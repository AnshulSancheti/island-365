var yc="170";var ad=0,Sh=1,ld=2;var Du=1,Mc=2,Yn=3,Ei=0,ze=1,Ke=2,Mi=0,Rs=1,To=2,Eh=3,wh=4,cd=5,Yi=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,gd=202,xd=203,el=204,nl=205,vd=206,_d=207,yd=208,Md=209,bd=210,Sd=211,Ed=212,wd=213,Td=214,il=0,sl=1,Sr=2,Ls=3,rl=4,ol=5,al=6,ll=7,bc=0,Ad=1,Rd=2,bi=0,Cd=1,Id=2,Pd=3,Sc=4,Ld=5,Dd=6,Ud=7;var Uu=300,Ds=301,Us=302,cl=303,hl=304,ta=306,wi=1e3,Ji=1001,ul=1002,hn=1003,Nd=1004;var $r=1005;var vn=1006,Sa=1007;var Nn=1008;var Kn=1009,Nu=1010,Ou=1011,Er=1012,Ec=1013,jn=1014,_n=1015,Pn=1016,wc=1017,Tc=1018,Ns=1020,Fu=35902,Bu=1021,zu=1022,An=1023,ku=1024,Hu=1025,Cs=1026,Os=1027,Nr=1028,Ac=1029,Vu=1030,Rc=1031;var Cc=1033,Mo=33776,bo=33777,So=33778,Eo=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,_l=37808,yl=37809,Ml=37810,bl=37811,Sl=37812,El=37813,wl=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,wo=36492,Dl=36494,Ul=36495,Gu=36283,Nl=36284,Ol=36285,Fl=36286;var Ao=2300,Bl=2301,Ea=2302,Th=2400,Ah=2401,Rh=2402;var Od=3200,Fd=3201;var Ic=0,Bd=1,yi="",Fe="srgb",$s="srgb-linear",ea="linear",ae="srgb";var hs=7680;var Ch=519,zd=512,kd=513,Hd=514,Wu=515,Vd=516,Gd=517,Wd=518,Xd=519,Ih=35044,Pc=35048;var Ph="300 es",Zn=2e3,Ro=2001,Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lh=1234567,vr=Math.PI/180,Fs=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function De(i,t,e){return Math.max(t,Math.min(e,i))}function Lc(i,t){return(i%t+t)%t}function qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yd(i,t,e){return i!==t?(e-i)/(t-i):0}function _r(i,t,e){return(1-e)*i+e*t}function $d(i,t,e,n){return _r(i,t,1-Math.exp(-e*n))}function Zd(i,t=1){return t-Math.abs(Lc(i,t*2)-t)}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qd(i,t){return i+Math.random()*(t-i)}function tp(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&(Lh=i);let t=Lh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function np(i){return i*vr}function ip(i){return i*Fs}function sp(i){return(i&i-1)===0&&i!==0}function rp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function op(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ap(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xu={DEG2RAD:vr,RAD2DEG:Fs,generateUUID:ss,clamp:De,euclideanModulo:Lc,mapLinear:qd,inverseLerp:Yd,lerp:_r,damp:$d,pingpong:Zd,smoothstep:Jd,smootherstep:Kd,randInt:jd,randFloat:Qd,randFloatSpread:tp,seededRandom:ep,degToRad:np,radToDeg:ip,isPowerOfTwo:sp,ceilPowerOfTwo:rp,floorPowerOfTwo:op,setQuaternionFromProperEuler:ap,normalize:Ze,denormalize:ws},nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],y=s[4],v=s[7],L=s[2],T=s[5],A=s[8];return r[0]=o*x+a*M+l*L,r[3]=o*m+a*y+l*T,r[6]=o*p+a*v+l*A,r[1]=c*x+h*M+f*L,r[4]=c*m+h*y+f*T,r[7]=c*p+h*v+f*A,r[2]=u*x+d*M+g*L,r[5]=u*m+d*y+g*T,r[8]=u*p+d*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(wa.makeScale(t,e)),this}rotate(t){return this.premultiply(wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wa=new Yt;function qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lp(){let i=Co("canvas");return i.style.display="block",i}var Dh={};function gr(i){i in Dh||(Dh[i]=!0,console.warn(i))}function cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function up(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uh=[.64,.33,.3,.6,.15,.06],Nh=[.2126,.7152,.0722],Oh=[.3127,.329],Fh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[$s]:{primaries:Uh,whitePoint:Oh,transfer:ea,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:Nh,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:Uh,whitePoint:Oh,transfer:ae,toXYZ:Fh,fromXYZ:Bh,luminanceCoefficients:Nh,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});var us,zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=Co("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fp=0,Io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dp=0,Ye=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=vn,o=Nn,a=An,l=Kn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ss(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Uu;Ye.DEFAULT_ANISOTROPY=1;var ye=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,L=(p+1)/2,T=(h+u)/4,A=(f+x)/4,w=(g+m)/4;return y>v&&y>L?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=w/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=A/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ye(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bs=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let L=Math.sqrt(y),T=Math.atan2(L,p*M);m=Math.sin(m*T)/L,a=Math.sin(a*T)/L}let v=a*M;if(l=l*m+u*v,c=c*m+d*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Aa=new U,zh=new $e,un=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Jr.subVectors(this.max,hr),fs.subVectors(t.a,hr),ds.subVectors(t.b,hr),ps.subVectors(t.c,hr),pi.subVectors(ds,fs),mi.subVectors(ps,ds),ki.subVectors(fs,ps);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-ki.z,ki.y,pi.z,0,-pi.x,mi.z,0,-mi.x,ki.z,0,-ki.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-ki.y,ki.x,0];return!Ra(e,fs,ds,ps,Jr)||(e=[1,0,0,0,1,0,0,0,1],!Ra(e,fs,ds,ps,Jr))?!1:(Kr.crossVectors(pi,mi),e=[Kr.x,Kr.y,Kr.z],Ra(e,fs,ds,ps,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new U,new U,new U,new U,new U,new U,new U,new U],En=new U,Zr=new un,fs=new U,ds=new U,ps=new U,pi=new U,mi=new U,ki=new U,hr=new U,Jr=new U,Kr=new U,Hi=new U;function Ra(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pp=new un,ur=new U,Ca=new U,Rn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Ca)),this.expandByPoint(ur.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new U,Ia=new U,jr=new U,gi=new U,Pa=new U,Qr=new U,La=new U,zs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ia.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Ia);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jr),a=gi.dot(this.direction),l=-gi.dot(jr),c=gi.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ia).addScaledVector(jr,u),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){Pa.subVectors(e,t),Qr.subVectors(n,t),La.crossVectors(Pa,Qr);let o=this.direction.dot(La),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let l=a*this.direction.dot(Qr.crossVectors(gi,Qr));if(l<0)return null;let c=a*this.direction.dot(Pa.cross(gi));if(c<0||l+c>o)return null;let h=-a*gi.dot(La);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),xi.crossVectors(n,ln),xi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),xi.crossVectors(n,ln)),xi.normalize(),to.crossVectors(ln,xi),s[0]=xi.x,s[4]=to.x,s[8]=ln.x,s[1]=xi.y,s[5]=to.y,s[9]=ln.y,s[2]=xi.z,s[6]=to.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],y=n[7],v=n[11],L=n[15],T=s[0],A=s[4],w=s[8],b=s[12],_=s[1],R=s[5],N=s[9],D=s[13],O=s[2],G=s[6],k=s[10],tt=s[14],q=s[3],st=s[7],at=s[11],ft=s[15];return r[0]=o*T+a*_+l*O+c*q,r[4]=o*A+a*R+l*G+c*st,r[8]=o*w+a*N+l*k+c*at,r[12]=o*b+a*D+l*tt+c*ft,r[1]=h*T+f*_+u*O+d*q,r[5]=h*A+f*R+u*G+d*st,r[9]=h*w+f*N+u*k+d*at,r[13]=h*b+f*D+u*tt+d*ft,r[2]=g*T+x*_+m*O+p*q,r[6]=g*A+x*R+m*G+p*st,r[10]=g*w+x*N+m*k+p*at,r[14]=g*b+x*D+m*tt+p*ft,r[3]=M*T+y*_+v*O+L*q,r[7]=M*A+y*R+v*G+L*st,r[11]=M*w+y*N+v*k+L*at,r[15]=M*b+y*D+v*tt+L*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,y=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,v=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,L=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,T=e*M+n*y+s*v+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=M*A,t[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*A,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*A,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*A,t[4]=y*A,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*p-e*f*p)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*A,t[12]=L*A,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,M=l*c,y=l*h,v=l*f,L=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*L,s[1]=(d+v)*L,s[2]=(g-y)*L,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(u+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(m-M)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],wn.copy(this);let c=1/r,h=1/o,f=1/a;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Zn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,g;if(a===Zn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ro)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Zn){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*c,d=(n+s)*h,g,x;if(a===Zn)g=(o+r)*f,x=-2*f;else if(a===Ro)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new U,wn=new Qt,mp=new U(0,0,0),gp=new U(1,1,1),xi=new U,to=new U,ln=new U,kh=new Qt,Hh=new $e,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-De(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,Vh=new U,gs=new $e,Wn=new Qt,eo=new U,fr=new U,vp=new U,_p=new $e,Gh=new U(1,0,0),Wh=new U(0,1,0),Xh=new U(0,0,1),qh={type:"added"},yp={type:"removed"},xs={type:"childadded",child:null},Da={type:"childremoved",child:null},be=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new fn,n=new $e,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Yt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Gh,t)}rotateY(t){return this.rotateOnAxis(Wh,t)}rotateZ(t){return this.rotateOnAxis(Xh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gh,t)}translateY(t){return this.translateOnAxis(Wh,t)}translateZ(t){return this.translateOnAxis(Xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(fr,eo,this.up):Wn.lookAt(eo,fr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(Wn),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qh),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};be.DEFAULT_UP=new U(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new U,Xn=new U,Ua=new U,qn=new U,vs=new U,_s=new U,Yh=new U,Na=new U,Oa=new U,Fa=new U,Ba=new ye,za=new ye,ka=new ye,$i=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Xn.subVectors(n,e),Ua.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(Xn),l=Tn.dot(Ua),c=Xn.dot(Xn),h=Xn.dot(Ua),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ba,r.x),o.addScaledVector(za,r.y),o.addScaledVector(ka,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Xn.subVectors(t,e),Tn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Tn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),_s.subVectors(r,n),Na.subVectors(t,n);let l=vs.dot(Na),c=_s.dot(Na);if(l<=0&&c<=0)return e.copy(n);Oa.subVectors(t,s);let h=vs.dot(Oa),f=_s.dot(Oa);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(vs,o);Fa.subVectors(t,r);let d=vs.dot(Fa),g=_s.dot(Fa);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(_s,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Yh.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Yh,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(vs,o).addScaledVector(_s,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Lc(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return jt.fromWorkingColorSpace(qe.copy(this),t),Math.round(De(qe.r*255,0,255))*65536+Math.round(De(qe.g*255,0,255))*256+Math.round(De(qe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Fe){jt.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(no);let n=_r(vi.h,no.h,e),s=_r(vi.s,no.s,e),r=_r(vi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Dt;Dt.NAMES=Yu;var Mp=0,Ai=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ss(),this.name="",this.blending=Rs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qn=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new U,io=new nt,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ih&&(t.usage=this.usage),t}};var Po=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},bp=0,xn=new Qt,Va=new be,ys=new U,cn=new un,dr=new un,Le=new U,se=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qu(t)?Lo:Po)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(cn.min,dr.min),cn.expandByPoint(Le),Le.addVectors(cn.max,dr.max),cn.expandByPoint(Le)):(cn.expandByPoint(dr.min),cn.expandByPoint(dr.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),Le.add(ys)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new U,l[w]=new U;let c=new U,h=new U,f=new U,u=new nt,d=new nt,g=new nt,x=new U,m=new U;function p(w,b,_){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,_),u.fromBufferAttribute(r,w),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[w].add(x),a[b].add(x),a[_].add(x),l[w].add(m),l[b].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,b=M.length;w<b;++w){let _=M[w],R=_.start,N=_.count;for(let D=R,O=R+N;D<O;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new U,v=new U,L=new U,T=new U;function A(w){L.fromBufferAttribute(s,w),T.copy(L);let b=a[w];y.copy(b),y.sub(L.multiplyScalar(L.dot(b))).normalize(),v.crossVectors(T,b);let R=v.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,R)}for(let w=0,b=M.length;w<b;++w){let _=M[w],R=_.start,N=_.count;for(let D=R,O=R+N;D<O;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new we(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Qt,Vi=new zs,so=new Rn,Zh=new U,ro=new U,oo=new U,ao=new U,Ga=new U,lo=new U,Jh=new U,co=new U,Ft=class extends be{constructor(t=new se,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Ga.fromBufferAttribute(f,t),o?lo.addScaledVector(Ga,h):lo.addScaledVector(Ga.sub(e),h))}e.add(lo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(so.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(so,Zh)===null||Vi.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&($h.copy(r).invert(),Vi.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,L=y;v<L;v+=3){let T=a.getX(v),A=a.getX(v+1),w=a.getX(v+2);s=ho(this,p,t,n,c,h,f,T,A,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=ho(this,o,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,L=y;v<L;v+=3){let T=v,A=v+1,w=v+2;s=ho(this,p,t,n,c,h,f,T,A,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,y=m+1,v=m+2;s=ho(this,o,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sp(i,t,e,n,s,r,o,a){let l;if(t.side===ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;co.copy(a),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ro),i.getVertexPosition(l,oo),i.getVertexPosition(c,ao);let h=Sp(i,t,e,n,ro,oo,ao,Jh);if(h){let f=new U;$i.getBarycoord(Jh,ro,oo,ao,f),s&&(h.uv=$i.getInterpolatedAttribute(s,a,l,c,f,new nt)),r&&(h.uv1=$i.getInterpolatedAttribute(r,a,l,c,f,new nt)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};$i.getNormal(ro,oo,ao,u.normal),h.face=u,h.barycoord=f}return h}var ke=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function g(x,m,p,M,y,v,L,T,A,w,b){let _=v/A,R=L/w,N=v/2,D=L/2,O=T/2,G=A+1,k=w+1,tt=0,q=0,st=new U;for(let at=0;at<k;at++){let ft=at*R-D;for(let Nt=0;Nt<G;Nt++){let Vt=Nt*_-N;st[x]=Vt*M,st[m]=ft*y,st[p]=O,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=T>0?1:-1,h.push(st.x,st.y,st.z),f.push(Nt/A),f.push(1-at/w),tt+=1}}for(let at=0;at<w;at++)for(let ft=0;ft<A;ft++){let Nt=u+ft+G*at,Vt=u+ft+G*(at+1),Z=u+(ft+1)+G*(at+1),lt=u+(ft+1)+G*at;l.push(Nt,Vt,lt),l.push(Vt,Z,lt),q+=6}a.addGroup(d,q,b),d+=q,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Ep(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var wp={clone:ks,merge:Je},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Do=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new U,Kh=new nt,jh=new nt,Be=class extends Do{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Kh,jh),e.subVectors(jh,Kh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,bs=1,Vl=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new Be(Ms,bs,t,e);r.layers=this.layers,this.add(r);let o=new Be(Ms,bs,t,e);o.layers=this.layers,this.add(o);let a=new Be(Ms,bs,t,e);a.layers=this.layers,this.add(a);let l=new Be(Ms,bs,t,e);l.layers=this.layers,this.add(l);let c=new Be(Ms,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Uo=class extends Ye{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new Se({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Mi});r.uniforms.tEquirect.value=e;let o=new Ft(s,r),a=e.minFilter;return e.minFilter===Nn&&(e.minFilter=vn),new Vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Wa=new U,Rp=new U,Cp=new Yt,$n=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wa.subVectors(n,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Rn,uo=new U,Ki=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,m-d,v-p).normalize(),n[1].setComponents(l+r,u+c,m+d,v+p).normalize(),n[2].setComponents(l+o,u+h,m+g,v+M).normalize(),n[3].setComponents(l-o,u-h,m-g,v-M).normalize(),n[4].setComponents(l-a,u-f,m-x,v-y).normalize(),e===Zn)n[5].setComponents(l+a,u+f,m+x,v+y).normalize();else if(e===Ro)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(uo.x=s.normal.x>0?t.max.x:t.min.x,uo.y=s.normal.y>0?t.max.y:t.min.y,uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ip(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ti=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let y=0;y<c;y++){let v=y*f-r;g.push(v,-M,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let y=M+c*p,v=M+c*(p+1),L=M+1+c*(p+1),T=M+1+c*p;d.push(y,v,T),d.push(v,L,T)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,em=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,nm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,am="gl_FragColor = linearToOutputTexel( gl_FragColor );",lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ym=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Im=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,km=`#if defined( USE_POINTS_UV )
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
#endif`,Hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qm=`#ifdef USE_NORMALMAP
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
#endif`,t0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,m0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,g0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,B0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,K0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,j0=`#define PHONG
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
}`,Q0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Pp,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Op,aomap_fragment:Fp,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:kp,begin_vertex:Hp,beginnormal_vertex:Vp,bsdfs:Gp,iridescence_fragment:Wp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:qp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Zp,color_fragment:Jp,color_pars_fragment:Kp,color_pars_vertex:jp,color_vertex:Qp,common:tm,cube_uv_reflection_fragment:em,defaultnormal_vertex:nm,displacementmap_pars_vertex:im,displacementmap_vertex:sm,emissivemap_fragment:rm,emissivemap_pars_fragment:om,colorspace_fragment:am,colorspace_pars_fragment:lm,envmap_fragment:cm,envmap_common_pars_fragment:hm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:pm,fog_pars_vertex:mm,fog_fragment:gm,fog_pars_fragment:xm,gradientmap_pars_fragment:vm,lightmap_pars_fragment:_m,lights_lambert_fragment:ym,lights_lambert_pars_fragment:Mm,lights_pars_begin:bm,lights_toon_fragment:Em,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Am,lights_physical_fragment:Rm,lights_physical_pars_fragment:Cm,lights_fragment_begin:Im,lights_fragment_maps:Pm,lights_fragment_end:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Um,logdepthbuf_pars_vertex:Nm,logdepthbuf_vertex:Om,map_fragment:Fm,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:km,metalnessmap_fragment:Hm,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Gm,morphcolor_vertex:Wm,morphnormal_vertex:Xm,morphtarget_pars_vertex:qm,morphtarget_vertex:Ym,normal_fragment_begin:$m,normal_fragment_maps:Zm,normal_pars_fragment:Jm,normal_pars_vertex:Km,normal_vertex:jm,normalmap_pars_fragment:Qm,clearcoat_normal_fragment_begin:t0,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:i0,opaque_fragment:s0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:a0,dithering_fragment:l0,dithering_pars_fragment:c0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:d0,shadowmap_vertex:p0,shadowmask_pars_fragment:m0,skinbase_vertex:g0,skinning_pars_vertex:x0,skinning_vertex:v0,skinnormal_vertex:_0,specularmap_fragment:y0,specularmap_pars_fragment:M0,tonemapping_fragment:b0,tonemapping_pars_fragment:S0,transmission_fragment:E0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:A0,uv_vertex:R0,worldpos_vertex:C0,background_vert:I0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:D0,cube_vert:U0,cube_frag:N0,depth_vert:O0,depth_frag:F0,distanceRGBA_vert:B0,distanceRGBA_frag:z0,equirect_vert:k0,equirect_frag:H0,linedashed_vert:V0,linedashed_frag:G0,meshbasic_vert:W0,meshbasic_frag:X0,meshlambert_vert:q0,meshlambert_frag:Y0,meshmatcap_vert:$0,meshmatcap_frag:Z0,meshnormal_vert:J0,meshnormal_frag:K0,meshphong_vert:j0,meshphong_frag:Q0,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg},pt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Je([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Je([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Je([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Je([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Je([pt.lights,pt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Un.physical={uniforms:Je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var fo={r:0,b:0,g:0},Wi=new fn,hg=new Qt;function ug(i,t,e,n,s,r,o){let a=new Dt(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function x(M){let y=!1,v=g(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let v=g(y);v&&(v.isCubeTexture||v.mapping===ta)?(h===void 0&&(h=new Ft(new ke(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:ks(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(y.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(Wi)),h.material.toneMapped=jt.getTransfer(v.colorSpace)!==ae,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ft(new ti(2,2),new Se({name:"BackgroundMaterial",uniforms:ks(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=jt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(fo,$u(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m}}function fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(_,R,N,D,O){let G=!1,k=f(D,N,R);r!==k&&(r=k,c(r.object)),G=d(_,D,N,O),G&&g(_,D,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(_,R,N,D),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function f(_,R,N){let D=N.wireframe===!0,O=n[_.id];O===void 0&&(O={},n[_.id]=O);let G=O[R.id];G===void 0&&(G={},O[R.id]=G);let k=G[D];return k===void 0&&(k=u(l()),G[D]=k),k}function u(_){let R=[],N=[],D=[];for(let O=0;O<e;O++)R[O]=0,N[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,R,N,D){let O=r.attributes,G=R.attributes,k=0,tt=N.getAttributes();for(let q in tt)if(tt[q].location>=0){let at=O[q],ft=G[q];if(ft===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor)),at===void 0||at.attribute!==ft||ft&&at.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(_,R,N,D){let O={},G=R.attributes,k=0,tt=N.getAttributes();for(let q in tt)if(tt[q].location>=0){let at=G[q];at===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(at=_.instanceColor));let ft={};ft.attribute=at,at&&at.data&&(ft.data=at.data),O[q]=ft,k++}r.attributes=O,r.attributesNum=k,r.index=D}function x(){let _=r.newAttributes;for(let R=0,N=_.length;R<N;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){let N=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;N[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),O[_]!==R&&(i.vertexAttribDivisor(_,R),O[_]=R)}function M(){let _=r.newAttributes,R=r.enabledAttributes;for(let N=0,D=R.length;N<D;N++)R[N]!==_[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function y(_,R,N,D,O,G,k){k===!0?i.vertexAttribIPointer(_,R,N,O,G):i.vertexAttribPointer(_,R,N,D,O,G)}function v(_,R,N,D){x();let O=D.attributes,G=N.getAttributes(),k=R.defaultAttributeValues;for(let tt in G){let q=G[tt];if(q.location>=0){let st=O[tt];if(st===void 0&&(tt==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),tt==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){let at=st.normalized,ft=st.itemSize,Nt=t.get(st);if(Nt===void 0)continue;let Vt=Nt.buffer,Z=Nt.type,lt=Nt.bytesPerElement,St=Z===i.INT||Z===i.UNSIGNED_INT||st.gpuType===Ec;if(st.isInterleavedBufferAttribute){let Y=st.data,ut=Y.stride,Et=st.offset;if(Y.isInstancedInterleavedBuffer){for(let yt=0;yt<q.locationSize;yt++)p(q.location+yt,Y.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let yt=0;yt<q.locationSize;yt++)m(q.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let yt=0;yt<q.locationSize;yt++)y(q.location+yt,ft/q.locationSize,Z,at,ut*lt,(Et+ft/q.locationSize*yt)*lt,St)}else{if(st.isInstancedBufferAttribute){for(let Y=0;Y<q.locationSize;Y++)p(q.location+Y,st.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Y=0;Y<q.locationSize;Y++)m(q.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let Y=0;Y<q.locationSize;Y++)y(q.location+Y,ft/q.locationSize,Z,at,ft*lt,ft/q.locationSize*Y*lt,St)}}else if(k!==void 0){let at=k[tt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(q.location,at);break;case 3:i.vertexAttrib3fv(q.location,at);break;case 4:i.vertexAttrib4fv(q.location,at);break;default:i.vertexAttrib1fv(q.location,at)}}}}M()}function L(){w();for(let _ in n){let R=n[_];for(let N in R){let D=R[N];for(let O in D)h(D[O].object),delete D[O];delete R[N]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let N in R){let D=R[N];for(let O in D)h(D[O].object),delete D[O];delete R[N]}delete n[_.id]}function A(_){for(let R in n){let N=n[R];if(N[_.id]===void 0)continue;let D=N[_.id];for(let O in D)h(D[O].object),delete D[O];delete N[_.id]}}function w(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function dg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let w=A===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!w)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:L,maxSamples:T}}function mg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,y=M*4,v=p.clippingState||null;l.value=v,v=h(g,u,y,d);for(let L=0;L!==y;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function gg(i){let t=new WeakMap;function e(o,a){return a===cl?o.mapping=Ds:a===hl&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ri=class extends Do{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ts=4,Qh=[.125,.215,.35,.446,.526,.582],Zi=20,Xa=new Ri,tu=new Dt,qa=null,Ya=0,$a=0,Za=!1,qi=(1+Math.sqrt(5))/2,Ss=1/qi,eu=[new U(-qi,Ss,0),new U(qi,Ss,0),new U(-Ss,0,qi),new U(Ss,0,qi),new U(0,qi,-Ss),new U(0,qi,Ss),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qa,Ya,$a),this._renderer.xr.enabled=Za,t.scissorTest=!1,po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Pn,format:An,colorSpace:$s,depthBuffer:!1},s=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(r)),this._blurMaterial=vg(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Xa)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(tu),h.toneMapping=bi,h.autoClear=!1;let d=new Qn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Ft(new ke,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(tu),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;po(s,M*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;po(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Xa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eu[(s-r-1)%eu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ft(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],M=0;for(let A=0;A<Zi;++A){let w=A/x,b=Math.exp(-w*w/2);p.push(b),A===0?M+=b:A<m&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;let v=this._sizeLods[s],L=3*v*(s>y-Ts?s-y+Ts:0),T=4*(this._cubeSize-v);po(e,L,T,3*v,2*v),l.setRenderTarget(e),l.render(f,Xa)}};function xg(i){let t=[],e=[],n=[],s=i,r=i-Ts+1+Qh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ts?l=Qh[o-i+Ts-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),y=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,w=T>2?0:-1,b=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];M.set(b,x*g*T),y.set(u,m*g*T);let _=[T,T,T,T,T,T];v.set(_,p*g*T)}let L=new se;L.setAttribute("position",new we(M,x)),L.setAttribute("uv",new we(y,m)),L.setAttribute("faceIndex",new we(v,p)),t.push(L),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(i,t,e){let n=new je(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vg(i,t,e){let n=new Float32Array(Zi),s=new U(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function iu(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function su(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Dc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _g(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===cl||l===hl,h=l===Ds||l===Us;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Hs(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Hs(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function yg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let y=0,v=M.length;y<v;y+=3){let L=M[y+0],T=M[y+1],A=M[y+2];u.push(L,T,T,A,A,L)}}else if(g!==void 0){let M=g.array;x=g.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let L=y+0,T=y+1,A=y+2;u.push(L,T,T,A,A,L)}}else return;let m=new(qu(u)?Lo:Po)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function bg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Sg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Eg(i,t,e){let n=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*L*4*f),A=new Bs(T,v,L,f);A.type=_n,A.needsUpdate=!0;let w=y*4;for(let _=0;_<f;_++){let R=m[_],N=p[_],D=M[_],O=v*L*4*_;for(let G=0;G<R.count;G++){let k=G*w;d===!0&&(s.fromBufferAttribute(R,G),T[O+k+0]=s.x,T[O+k+1]=s.y,T[O+k+2]=s.z,T[O+k+3]=0),g===!0&&(s.fromBufferAttribute(N,G),T[O+k+4]=s.x,T[O+k+5]=s.y,T[O+k+6]=s.z,T[O+k+7]=0),x===!0&&(s.fromBufferAttribute(D,G),T[O+k+8]=s.x,T[O+k+9]=s.y,T[O+k+10]=s.z,T[O+k+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new nt(v,L)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Vs=class extends Ye{constructor(t,e,n,s,r,o,a,l,c,h=Cs){if(h!==Cs&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Cs&&(n=jn),n===void 0&&h===Os&&(n=Ns),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:hn,this.minFilter=l!==void 0?l:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ju=new Ye,ru=new Vs(1,1),Ku=new Bs,ju=new Hl,Qu=new Uo,ou=[],au=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),Pe(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),Pe(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),Pe(e,n)}}function Dg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ru.compareFunction=Wu,r=ru):r=Ju,e.setTexture2D(t||r,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ju,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qu,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ku,s)}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Ig;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Fg;case 36294:return Bg;case 36295:return zg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(i,t){i.uniform1fv(this.addr,t)}function Yg(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function $g(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function Zg(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jg(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qg(i,t){i.uniform1iv(this.addr,t)}function tx(i,t){i.uniform2iv(this.addr,t)}function ex(i,t){i.uniform3iv(this.addr,t)}function nx(i,t){i.uniform4iv(this.addr,t)}function ix(i,t){i.uniform1uiv(this.addr,t)}function sx(i,t){i.uniform2uiv(this.addr,t)}function rx(i,t){i.uniform3uiv(this.addr,t)}function ox(i,t){i.uniform4uiv(this.addr,t)}function ax(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ju,r[o])}function lx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ju,r[o])}function cx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qu,r[o])}function hx(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ku,r[o])}function ux(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return $g;case 35666:return Zg;case 35674:return Jg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function uu(i,t){i.seq.push(t),i.map[t.id]=t}function fx(i,t,e){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),o=Ja.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uu(e,c===void 0?new Wl(a,i,t):new Xl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ql(a),uu(e,f)),e=f}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);fx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function fu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dx=37297,px=0;function mx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var du=new Yt;function gx(i){jt._getMatrix(du,jt.workingColorSpace,i);let t=`mat3( ${du.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mx(i.getShaderSource(t),o)}else return s}function xx(i,t){let e=gx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vx(i,t){let e;switch(t){case Cd:e="Linear";break;case Id:e="Reinhard";break;case Pd:e="Cineon";break;case Sc:e="ACESFilmic";break;case Dd:e="AgX";break;case Ud:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mo=new U;function _x(){jt.getLuminanceCoefficients(mo);let i=mo.x.toFixed(4),t=mo.y.toFixed(4),e=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xr(i){return i!==""}function mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(i){return i.replace(Sx,wx)}var Ex=new Map;function wx(i,t){let e=Wt[t];if(e===void 0){let n=Ex.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(Tx,Ax)}function Ax(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Cx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ix(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Px(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function Lx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Dx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Rx(e),c=Cx(e),h=Ix(e),f=Px(e),u=Lx(e),d=yx(e),g=Mx(r),x=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),p.length>0&&(p+=`
`)):(m=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),p=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==bi?vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,xx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=Yl(o),o=mu(o,e),o=gu(o,e),a=Yl(a),a=mu(a,e),a=gu(a,e),o=xu(o),a=xu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=M+m+o,v=M+p+a,L=fu(s,s.VERTEX_SHADER,y),T=fu(s,s.FRAGMENT_SHADER,v);s.attachShader(x,L),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(L).trim(),O=s.getShaderInfoLog(T).trim(),G=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,T);else{let tt=pu(s,L,"vertex"),q=pu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+tt+`
`+q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||O==="")&&(k=!1);k&&(R.diagnostics={runnable:G,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(L),s.deleteShader(T),w=new Ps(s,x),b=bx(s,x)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,dx)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=T,this}var Ux=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function Nx(i,t,e,n,s,r,o){let a=new wr,l=new $l,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,_,R,N,D){let O=N.fog,G=D.geometry,k=b.isMeshStandardMaterial?N.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),q=tt&&tt.mapping===ta?tt.image.height:null,st=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=at!==void 0?at.length:0,Nt=0;G.morphAttributes.position!==void 0&&(Nt=1),G.morphAttributes.normal!==void 0&&(Nt=2),G.morphAttributes.color!==void 0&&(Nt=3);let Vt,Z,lt,St;if(st){let oe=Un[st];Vt=oe.vertexShader,Z=oe.fragmentShader}else Vt=b.vertexShader,Z=b.fragmentShader,l.update(b),lt=l.getVertexShaderID(b),St=l.getFragmentShaderID(b);let Y=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Et=D.isInstancedMesh===!0,yt=D.isBatchedMesh===!0,Gt=!!b.map,j=!!b.matcap,rt=!!tt,P=!!b.aoMap,Rt=!!b.lightMap,ot=!!b.bumpMap,wt=!!b.normalMap,dt=!!b.displacementMap,Bt=!!b.emissiveMap,Mt=!!b.metalnessMap,I=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,J=b.dispersion>0,et=b.iridescence>0,K=b.sheen>0,Ct=b.transmission>0,mt=S&&!!b.anisotropyMap,bt=H&&!!b.clearcoatMap,Jt=H&&!!b.clearcoatNormalMap,ct=H&&!!b.clearcoatRoughnessMap,Tt=et&&!!b.iridescenceMap,zt=et&&!!b.iridescenceThicknessMap,kt=K&&!!b.sheenColorMap,At=K&&!!b.sheenRoughnessMap,Kt=!!b.specularMap,$t=!!b.specularColorMap,he=!!b.specularIntensityMap,F=Ct&&!!b.transmissionMap,gt=Ct&&!!b.thicknessMap,$=!!b.gradientMap,Q=!!b.alphaMap,_t=b.alphaTest>0,xt=!!b.alphaHash,Xt=!!b.extensions,_e=bi;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_e=i.toneMapping);let We={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Vt,fragmentShader:Z,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:yt,batchingColor:yt&&D._colorsTexture!==null,instancing:Et,instancingColor:Et&&D.instanceColor!==null,instancingMorph:Et&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:$s,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:j,envMap:rt,envMapMode:rt&&tt.mapping,envMapCubeUVHeight:q,aoMap:P,lightMap:Rt,bumpMap:ot,normalMap:wt,displacementMap:u&&dt,emissiveMap:Bt,normalMapObjectSpace:wt&&b.normalMapType===Bd,normalMapTangentSpace:wt&&b.normalMapType===Ic,metalnessMap:Mt,roughnessMap:I,anisotropy:S,anisotropyMap:mt,clearcoat:H,clearcoatMap:bt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ct,dispersion:J,iridescence:et,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:kt,sheenRoughnessMap:At,specularMap:Kt,specularColorMap:$t,specularIntensityMap:he,transmission:Ct,transmissionMap:F,thicknessMap:gt,gradientMap:$,opaque:b.transparent===!1&&b.blending===Rs&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:xt,combine:b.combine,mapUv:Gt&&x(b.map.channel),aoMapUv:P&&x(b.aoMap.channel),lightMapUv:Rt&&x(b.lightMap.channel),bumpMapUv:ot&&x(b.bumpMap.channel),normalMapUv:wt&&x(b.normalMap.channel),displacementMapUv:dt&&x(b.displacementMap.channel),emissiveMapUv:Bt&&x(b.emissiveMap.channel),metalnessMapUv:Mt&&x(b.metalnessMap.channel),roughnessMapUv:I&&x(b.roughnessMap.channel),anisotropyMapUv:mt&&x(b.anisotropyMap.channel),clearcoatMapUv:bt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(b.sheenRoughnessMap.channel),specularMapUv:Kt&&x(b.specularMap.channel),specularColorMapUv:$t&&x(b.specularColorMap.channel),specularIntensityMapUv:he&&x(b.specularIntensityMap.channel),transmissionMapUv:F&&x(b.transmissionMap.channel),thicknessMapUv:gt&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(wt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Gt||Q),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Nt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&jt.getTransfer(b.map.colorSpace)===ae,decodeVideoTextureEmissive:Bt&&b.emissiveMap.isVideoTexture===!0&&jt.getTransfer(b.emissiveMap.colorSpace)===ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ke,flipSided:b.side===ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)_.push(R),_.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(_,b),y(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function M(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function y(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let _=g[b.type],R;if(_){let N=Un[_];R=wp.clone(N.uniforms)}else R=b.uniforms;return R}function L(b,_){let R;for(let N=0,D=h.length;N<D;N++){let O=h[N];if(O.cacheKey===_){R=O,++R.usedTimes;break}}return R===void 0&&(R=new Dx(i,_,b,r),h.push(R)),R}function T(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:w}}function Ox(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _u(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||Fx),n.length>1&&n.sort(u||_u),s.length>1&&s.sort(u||_u)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yu,i.set(n,[o])):s>=r.length?(o=new yu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Dt};break;case"SpotLight":e={position:new U,direction:new U,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hx=0;function Vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gx(i){let t=new zx,e=kx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Qt,o=new Qt;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,M=0,y=0,v=0,L=0,T=0,A=0;c.sort(Vx);for(let b=0,_=c.length;b<_;b++){let R=c[b],N=R.color,D=R.intensity,O=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*D,f+=N.g*D,u+=N.b*D;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],D);A++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,q=e.get(R);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(N).multiplyScalar(D),k.distance=O,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[x]=k;let tt=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,tt.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=tt.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(N).multiplyScalar(D),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let tt=R.shadow,q=e.get(R);q.shadowIntensity=tt.intensity,q.shadowBias=tt.bias,q.shadowNormalBias=tt.normalBias,q.shadowRadius=tt.radius,q.shadowMapSize=tt.mapSize,q.shadowCameraNear=tt.camera.near,q.shadowCameraFar=tt.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,y++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(D),k.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==x||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==M||w.numPointShadows!==y||w.numSpotShadows!==v||w.numSpotMaps!==L||w.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+L-T,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,w.directionalLength=d,w.pointLength=g,w.spotLength=x,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=M,w.numPointShadows=y,w.numSpotShadows=v,w.numSpotMaps=L,w.numLightProbes=A,n.version=Hx++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Mu(i){let t=new Gx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mu(i),t.set(s,[a])):r>=o.length?(a=new Mu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jl=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yx(i,t,e){let n=new Ki,s=new nt,r=new nt,o=new ye,a=new Jl({depthPacking:Fd}),l=new Kl,c={},h=e.maxTextureSize,f={[Ei]:ze,[ze]:Ei,[Ke]:Ke},u=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ft(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(T,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Mi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==Yn&&this.type===Yn,O=p===Yn&&this.type!==Yn;for(let G=0,k=T.length;G<k;G++){let tt=T[G],q=tt.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let st=q.getFrameExtents();if(s.multiply(st),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,q.mapSize.y=r.y)),q.map===null||D===!0||O===!0){let ft=this.type!==Yn?{minFilter:hn,magFilter:hn}:{};q.map!==null&&q.map.dispose(),q.map=new je(s.x,s.y,ft),q.map.texture.name=tt.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let at=q.getViewportCount();for(let ft=0;ft<at;ft++){let Nt=q.getViewport(ft);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),N.viewport(o),q.updateMatrices(tt,ft),n=q.getFrustum(),v(A,w,q.camera,tt,this.type)}q.isPointLightShadow!==!0&&this.type===Yn&&M(q,w),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,R)};function M(T,A){let w=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new je(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,w,u,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,w,d,x,null)}function y(T,A,w,b){let _=null,R=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)_=R;else if(_=w.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let N=_.uuid,D=A.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let G=O[D];G===void 0&&(G=_.clone(),O[D]=G,A.addEventListener("dispose",L)),_=G}if(_.visible=A.visible,_.wireframe=A.wireframe,b===Yn?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:f[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,w.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=i.properties.get(_);N.light=w}return _}function v(T,A,w,b,_){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Yn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let D=t.update(T),O=T.material;if(Array.isArray(O)){let G=D.groups;for(let k=0,tt=G.length;k<tt;k++){let q=G[k],st=O[q.materialIndex];if(st&&st.visible){let at=y(T,st,b,_);T.onBeforeShadow(i,T,A,w,D,at,q),i.renderBufferDirect(w,null,D,at,T,q),T.onAfterShadow(i,T,A,w,D,at,q)}}}else if(O.visible){let G=y(T,O,b,_);T.onBeforeShadow(i,T,A,w,D,G,null),i.renderBufferDirect(w,null,D,G,T,null),T.onAfterShadow(i,T,A,w,D,G,null)}}let N=T.children;for(let D=0,O=N.length;D<O;D++)v(N[D],A,w,b,_)}function L(T){T.target.removeEventListener("dispose",L);for(let w in c){let b=c[w],_=T.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var $x={[il]:sl,[Sr]:al,[rl]:ll,[Ls]:ol,[sl]:il,[al]:Sr,[ll]:rl,[ol]:Ls};function Zx(i,t){function e(){let F=!1,gt=new ye,$=null,Q=new ye(0,0,0,0);return{setMask:function(_t){$!==_t&&!F&&(i.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){F=_t},setClear:function(_t,xt,Xt,_e,We){We===!0&&(_t*=_e,xt*=_e,Xt*=_e),gt.set(_t,xt,Xt,_e),Q.equals(gt)===!1&&(i.clearColor(_t,xt,Xt,_e),Q.copy(gt))},reset:function(){F=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,$=null,Q=null,_t=null;return{setReversed:function(xt){if(gt!==xt){let Xt=t.get("EXT_clip_control");gt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let _e=_t;_t=null,this.setClear(_e)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?Y(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(xt){$!==xt&&!F&&(i.depthMask(xt),$=xt)},setFunc:function(xt){if(gt&&(xt=$x[xt]),Q!==xt){switch(xt){case il:i.depthFunc(i.NEVER);break;case sl:i.depthFunc(i.ALWAYS);break;case Sr:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=xt}},setLocked:function(xt){F=xt},setClear:function(xt){_t!==xt&&(gt&&(xt=1-xt),i.clearDepth(xt),_t=xt)},reset:function(){F=!1,$=null,Q=null,_t=null,gt=!1}}}function s(){let F=!1,gt=null,$=null,Q=null,_t=null,xt=null,Xt=null,_e=null,We=null;return{setTest:function(oe){F||(oe?Y(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(oe){gt!==oe&&!F&&(i.stencilMask(oe),gt=oe)},setFunc:function(oe,bn,kn){($!==oe||Q!==bn||_t!==kn)&&(i.stencilFunc(oe,bn,kn),$=oe,Q=bn,_t=kn)},setOp:function(oe,bn,kn){(xt!==oe||Xt!==bn||_e!==kn)&&(i.stencilOp(oe,bn,kn),xt=oe,Xt=bn,_e=kn)},setLocked:function(oe){F=oe},setClear:function(oe){We!==oe&&(i.clearStencil(oe),We=oe)},reset:function(){F=!1,gt=null,$=null,Q=null,_t=null,xt=null,Xt=null,_e=null,We=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,v=null,L=null,T=null,A=new Dt(0,0,0),w=0,b=!1,_=null,R=null,N=null,D=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=tt>=2);let st=null,at={},ft=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Vt=new ye().fromArray(ft),Z=new ye().fromArray(Nt);function lt(F,gt,$,Q){let _t=new Uint8Array(4),xt=i.createTexture();i.bindTexture(F,xt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<$;Xt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(gt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return xt}let St={};St[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Ls),ot(!1),wt(Sh),Y(i.CULL_FACE),P(Mi);function Y(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ut(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Et(F,gt){return f[F]!==gt?(i.bindFramebuffer(F,gt),f[F]=gt,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function yt(F,gt){let $=d,Q=!1;if(F){$=u.get(gt),$===void 0&&($=[],u.set(gt,$));let _t=F.textures;if($.length!==_t.length||$[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Xt=_t.length;xt<Xt;xt++)$[xt]=i.COLOR_ATTACHMENT0+xt;$.length=_t.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function Gt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let j={[Yi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};j[fd]=i.MIN,j[dd]=i.MAX;let rt={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[el]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[xd]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,gt,$,Q,_t,xt,Xt,_e,We,oe){if(F===Mi){x===!0&&(ut(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),F!==cd){if(F!==m||oe!==b){if((p!==Yi||v!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,v=Yi),oe)switch(F){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case To:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,y=null,L=null,T=null,A.set(0,0,0),w=0,m=F,b=oe}return}_t=_t||gt,xt=xt||$,Xt=Xt||Q,(gt!==p||_t!==v)&&(i.blendEquationSeparate(j[gt],j[_t]),p=gt,v=_t),($!==M||Q!==y||xt!==L||Xt!==T)&&(i.blendFuncSeparate(rt[$],rt[Q],rt[xt],rt[Xt]),M=$,y=Q,L=xt,T=Xt),(_e.equals(A)===!1||We!==w)&&(i.blendColor(_e.r,_e.g,_e.b,We),A.copy(_e),w=We),m=F,b=!1}function Rt(F,gt){F.side===Ke?ut(i.CULL_FACE):Y(i.CULL_FACE);let $=F.side===ze;gt&&($=!$),ot($),F.blending===Rs&&F.transparent===!1?P(Mi):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Q=F.stencilWrite;a.setTest(Q),Q&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Bt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(F){_!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),_=F)}function wt(F){F!==ad?(Y(i.CULL_FACE),F!==R&&(F===Sh?i.cullFace(i.BACK):F===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),R=F}function dt(F){F!==N&&(k&&i.lineWidth(F),N=F)}function Bt(F,gt,$){F?(Y(i.POLYGON_OFFSET_FILL),(D!==gt||O!==$)&&(i.polygonOffset(gt,$),D=gt,O=$)):ut(i.POLYGON_OFFSET_FILL)}function Mt(F){F?Y(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+G-1),st!==F&&(i.activeTexture(F),st=F)}function S(F,gt,$){$===void 0&&(st===null?$=i.TEXTURE0+G-1:$=st);let Q=at[$];Q===void 0&&(Q={type:void 0,texture:void 0},at[$]=Q),(Q.type!==F||Q.texture!==gt)&&(st!==$&&(i.activeTexture($),st=$),i.bindTexture(F,gt||St[F]),Q.type=F,Q.texture=gt)}function H(){let F=at[st];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){Vt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Vt.copy(F))}function At(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function Kt(F,gt){let $=c.get(gt);$===void 0&&($=new WeakMap,c.set(gt,$));let Q=$.get(F);Q===void 0&&(Q=i.getUniformBlockIndex(gt,F.name),$.set(F,Q))}function $t(F,gt){let Q=c.get(gt).get(F);l.get(gt)!==Q&&(i.uniformBlockBinding(gt,Q,F.__bindingPointIndex),l.set(gt,Q))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,at={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,M=null,y=null,v=null,L=null,T=null,A=new Dt(0,0,0),w=0,b=!1,_=null,R=null,N=null,D=null,O=null,Vt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ut,bindFramebuffer:Et,drawBuffers:yt,useProgram:Gt,setBlending:P,setMaterial:Rt,setFlipSided:ot,setCullFace:wt,setLineWidth:dt,setPolygonOffset:Bt,setScissorTest:Mt,activeTexture:I,bindTexture:S,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Tt,texImage3D:zt,updateUBOMapping:Kt,uniformBlockBinding:$t,texStorage2D:Jt,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:kt,viewport:At,reset:he}}function bu(i,t,e,n){let s=Jx(n);switch(e){case Bu:return i*t;case ku:return i*t;case Hu:return i*t*2;case Nr:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case Vu:return i*t*2/s.components*s.byteLength;case Rc:return i*t*2/s.components*s.byteLength;case zu:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Cc:return i*t*4/s.components*s.byteLength;case Mo:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wo:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gu:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ol:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jx(i){switch(i){case Kn:case Nu:return{byteLength:1,components:1};case Er:case Ou:case Pn:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case jn:case Ec:case _n:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Kx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):Co("canvas")}function x(I,S,H){let J=1,et=Mt(I);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(J*et.width),Ct=Math.floor(J*et.height);f===void 0&&(f=g(K,Ct));let mt=S?g(K,Ct):f;return mt.width=K,mt.height=Ct,mt.getContext("2d").drawImage(I,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+Ct+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,S,H,J,et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=S;if(S===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),S===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),S===i.RGBA){let Ct=et?ea:jt.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Ct===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(I,S){let H;return I?S===null||S===jn||S===Ns?H=i.DEPTH24_STENCIL8:S===_n?H=i.DEPTH32F_STENCIL8:S===Er&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Ns?H=i.DEPTH_COMPONENT24:S===_n?H=i.DEPTH_COMPONENT32F:S===Er&&(H=i.DEPTH_COMPONENT16),H}function L(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==vn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function T(I){let S=I.target;S.removeEventListener("dispose",T),w(S),S.isVideoTexture&&h.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),_(S)}function w(I){let S=n.get(I);if(S.__webglInit===void 0)return;let H=I.source,J=u.get(H);if(J){let et=J[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(I),Object.keys(J).length===0&&u.delete(H)}n.remove(I)}function b(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let H=I.source,J=u.get(H);delete J[S.__cacheKey],o.memory.textures--}function _(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let et=0;et<S.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[J][et]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=I.textures;for(let J=0,et=H.length;J<et;J++){let K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(I)}let R=0;function N(){R=0}function D(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function O(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function G(I,S){let H=n.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,I,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function k(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function tt(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){Z(H,I,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function q(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){lt(H,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let st={[wi]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},at={[hn]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},ft={[zd]:i.NEVER,[Xd]:i.ALWAYS,[kd]:i.LESS,[Wu]:i.LEQUAL,[Hd]:i.EQUAL,[Wd]:i.GEQUAL,[Vd]:i.GREATER,[Gd]:i.NOTEQUAL};function Nt(I,S){if(S.type===_n&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===vn||S.magFilter===Sa||S.magFilter===$r||S.magFilter===Nn||S.minFilter===vn||S.minFilter===Sa||S.minFilter===$r||S.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,st[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==$r&&S.minFilter!==Nn||S.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Vt(I,S){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",T));let J=S.source,et=u.get(J);et===void 0&&(et={},u.set(J,et));let K=O(S);if(K!==I.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[K].usedTimes++;let Ct=et[I.__cacheKey];Ct!==void 0&&(et[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(S)),I.__cacheKey=K,I.__webglTexture=et[K].texture}return H}function Z(I,S,H){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let et=Vt(I,S),K=S.source;e.bindTexture(J,I.__webglTexture,i.TEXTURE0+H);let Ct=n.get(K);if(K.version!==Ct.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let mt=jt.getPrimaries(jt.workingColorSpace),bt=S.colorSpace===yi?null:jt.getPrimaries(S.colorSpace),Jt=S.colorSpace===yi||mt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ct=x(S.image,!1,s.maxTextureSize);ct=Bt(S,ct);let Tt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),kt=y(S.internalFormat,Tt,zt,S.colorSpace,S.isVideoTexture);Nt(J,S);let At,Kt=S.mipmaps,$t=S.isVideoTexture!==!0,he=Ct.__version===void 0||et===!0,F=K.dataReady,gt=L(S,ct);if(S.isDepthTexture)kt=v(S.format===Os,S.type),he&&($t?e.texStorage2D(i.TEXTURE_2D,1,kt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,kt,ct.width,ct.height,0,Tt,zt,null));else if(S.isDataTexture)if(Kt.length>0){$t&&he&&e.texStorage2D(i.TEXTURE_2D,gt,kt,Kt[0].width,Kt[0].height);for(let $=0,Q=Kt.length;$<Q;$++)At=Kt[$],$t?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,$,kt,At.width,At.height,0,Tt,zt,At.data);S.generateMipmaps=!1}else $t?(he&&e.texStorage2D(i.TEXTURE_2D,gt,kt,ct.width,ct.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,zt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,kt,ct.width,ct.height,0,Tt,zt,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){$t&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,kt,Kt[0].width,Kt[0].height,ct.depth);for(let $=0,Q=Kt.length;$<Q;$++)if(At=Kt[$],S.format!==An)if(Tt!==null)if($t){if(F)if(S.layerUpdates.size>0){let _t=bu(At.width,At.height,S.format,S.type);for(let xt of S.layerUpdates){let Xt=At.data.subarray(xt*_t/At.data.BYTES_PER_ELEMENT,(xt+1)*_t/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,xt,At.width,At.height,1,Tt,Xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ct.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,kt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ct.depth,Tt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,kt,At.width,At.height,ct.depth,0,Tt,zt,At.data)}else{$t&&he&&e.texStorage2D(i.TEXTURE_2D,gt,kt,Kt[0].width,Kt[0].height);for(let $=0,Q=Kt.length;$<Q;$++)At=Kt[$],S.format!==An?Tt!==null?$t?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,$,kt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,$,kt,At.width,At.height,0,Tt,zt,At.data)}else if(S.isDataArrayTexture)if($t){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,kt,ct.width,ct.height,ct.depth),F)if(S.layerUpdates.size>0){let $=bu(ct.width,ct.height,S.format,S.type);for(let Q of S.layerUpdates){let _t=ct.data.subarray(Q*$/ct.data.BYTES_PER_ELEMENT,(Q+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ct.width,ct.height,1,Tt,zt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,zt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,ct.width,ct.height,ct.depth,0,Tt,zt,ct.data);else if(S.isData3DTexture)$t?(he&&e.texStorage3D(i.TEXTURE_3D,gt,kt,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,zt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,kt,ct.width,ct.height,ct.depth,0,Tt,zt,ct.data);else if(S.isFramebufferTexture){if(he)if($t)e.texStorage2D(i.TEXTURE_2D,gt,kt,ct.width,ct.height);else{let $=ct.width,Q=ct.height;for(let _t=0;_t<gt;_t++)e.texImage2D(i.TEXTURE_2D,_t,kt,$,Q,0,Tt,zt,null),$>>=1,Q>>=1}}else if(Kt.length>0){if($t&&he){let $=Mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,gt,kt,$.width,$.height)}for(let $=0,Q=Kt.length;$<Q;$++)At=Kt[$],$t?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Tt,zt,At):e.texImage2D(i.TEXTURE_2D,$,kt,Tt,zt,At);S.generateMipmaps=!1}else if($t){if(he){let $=Mt(ct);e.texStorage2D(i.TEXTURE_2D,gt,kt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,ct)}else e.texImage2D(i.TEXTURE_2D,0,kt,Tt,zt,ct);m(S)&&p(J),Ct.__version=K.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function lt(I,S,H){if(S.image.length!==6)return;let J=Vt(I,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let K=n.get(et);if(et.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+H);let Ct=jt.getPrimaries(jt.workingColorSpace),mt=S.colorSpace===yi?null:jt.getPrimaries(S.colorSpace),bt=S.colorSpace===yi||Ct===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Jt=S.isCompressedTexture||S.image[0].isCompressedTexture,ct=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let Q=0;Q<6;Q++)!Jt&&!ct?Tt[Q]=x(S.image[Q],!0,s.maxCubemapSize):Tt[Q]=ct?S.image[Q].image:S.image[Q],Tt[Q]=Bt(S,Tt[Q]);let zt=Tt[0],kt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Kt=y(S.internalFormat,kt,At,S.colorSpace),$t=S.isVideoTexture!==!0,he=K.__version===void 0||J===!0,F=et.dataReady,gt=L(S,zt);Nt(i.TEXTURE_CUBE_MAP,S);let $;if(Jt){$t&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Kt,zt.width,zt.height);for(let Q=0;Q<6;Q++){$=Tt[Q].mipmaps;for(let _t=0;_t<$.length;_t++){let xt=$[_t];S.format!==An?kt!==null?$t?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,xt.width,xt.height,kt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Kt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,xt.width,xt.height,kt,At,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Kt,xt.width,xt.height,0,kt,At,xt.data)}}}else{if($=S.mipmaps,$t&&he){$.length>0&&gt++;let Q=Mt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ct){$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Tt[Q].width,Tt[Q].height,kt,At,Tt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Tt[Q].width,Tt[Q].height,0,kt,At,Tt[Q].data);for(let _t=0;_t<$.length;_t++){let Xt=$[_t].image[Q].image;$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Xt.width,Xt.height,kt,At,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Kt,Xt.width,Xt.height,0,kt,At,Xt.data)}}else{$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,kt,At,Tt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,kt,At,Tt[Q]);for(let _t=0;_t<$.length;_t++){let xt=$[_t];$t?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,kt,At,xt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Kt,kt,At,xt.image[Q])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function St(I,S,H,J,et,K){let Ct=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),bt=y(H.internalFormat,Ct,mt,H.colorSpace),Jt=n.get(S),ct=n.get(H);if(ct.__renderTarget=S,!Jt.__hasExternalTextures){let Tt=Math.max(1,S.width>>K),zt=Math.max(1,S.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,bt,Tt,zt,S.depth,0,Ct,mt,null):e.texImage2D(et,K,bt,Tt,zt,0,Ct,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,ct.__webglTexture,0,ot(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,ct.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(I,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let J=S.depthTexture,et=J&&J.isDepthTexture?J.type:null,K=v(S.stencilBuffer,et),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=ot(S);wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,K,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,K,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,K,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let J=S.textures;for(let et=0;et<J.length;et++){let K=J[et],Ct=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),bt=y(K.internalFormat,Ct,mt,K.colorSpace),Jt=ot(S);H&&wt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,bt,S.width,S.height):wt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let et=J.__webglTexture,K=ot(S);if(S.depthTexture.format===Cs)wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===Os)wt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Et(I){let S=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let J=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=J}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,I)}else if(H){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Y(S.__webglDepthbuffer[J],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Y(S.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(I,S,H){let J=n.get(I);S!==void 0&&St(J.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Et(I)}function Gt(I){let S=I.texture,H=n.get(I),J=n.get(S);I.addEventListener("dispose",A);let et=I.textures,K=I.isWebGLCubeRenderTarget===!0,Ct=et.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let bt=0;bt<S.mipmaps.length;bt++)H.__webglFramebuffer[mt][bt]=i.createFramebuffer()}else H.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)H.__webglFramebuffer[mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let mt=0,bt=et.length;mt<bt;mt++){let Jt=n.get(et[mt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&wt(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<et.length;mt++){let bt=et[mt];H.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);let Jt=r.convert(bt.format,bt.colorSpace),ct=r.convert(bt.type),Tt=y(bt.internalFormat,Jt,ct,bt.colorSpace,I.isXRRenderTarget===!0),zt=ot(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)St(H.__webglFramebuffer[mt][bt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else St(H.__webglFramebuffer[mt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,bt=et.length;mt<bt;mt++){let Jt=et[mt],ct=n.get(Jt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),Nt(i.TEXTURE_2D,Jt),St(H.__webglFramebuffer,I,Jt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,J.__webglTexture),Nt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)St(H.__webglFramebuffer[bt],I,S,i.COLOR_ATTACHMENT0,mt,bt);else St(H.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,mt,0);m(S)&&p(mt),e.unbindTexture()}I.depthBuffer&&Et(I)}function j(I){let S=I.textures;for(let H=0,J=S.length;H<J;H++){let et=S[H];if(m(et)){let K=M(I),Ct=n.get(et).__webglTexture;e.bindTexture(K,Ct),p(K),e.unbindTexture()}}}let rt=[],P=[];function Rt(I){if(I.samples>0){if(wt(I)===!1){let S=I.textures,H=I.width,J=I.height,et=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),mt=S.length>1;if(mt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let Jt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),l===!0&&(rt.length=0,P.length=0,rt.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rt.push(K),P.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);let Jt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ot(I){return Math.min(s.maxSamples,I.samples)}function wt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function dt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Bt(I,S){let H=I.colorSpace,J=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==$s&&H!==yi&&(jt.getTransfer(H)===ae?(J!==An||et!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=tt,this.setTextureCube=q,this.rebindTextures=yt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=St,this.useMultisampledRTT=wt}function jx(i,t){function e(n,s=yi){let r,o=jt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.BYTE;if(n===Ou)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===zu)return i.RGB;if(n===An)return i.RGBA;if(n===ku)return i.LUMINANCE;if(n===Hu)return i.LUMINANCE_ALPHA;if(n===Cs)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===Nr)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Vu)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Mo||n===bo||n===So||n===Eo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===yl||n===Ml||n===bl||n===Sl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gu||n===Nl||n===Ol||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ev=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ye,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Se({vertexShader:tv,fragmentShader:ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=new Ql,m=e.getContextAttributes(),p=null,M=null,y=[],v=[],L=new nt,T=null,A=new Be;A.viewport=new ye;let w=new Be;w.viewport=new ye;let b=[A,w],_=new jl,R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let lt=y[Z];return lt===void 0&&(lt=new yr,y[Z]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Z){let lt=y[Z];return lt===void 0&&(lt=new yr,y[Z]=lt),lt.getGripSpace()},this.getHand=function(Z){let lt=y[Z];return lt===void 0&&(lt=new yr,y[Z]=lt),lt.getHandSpace()};function D(Z){let lt=v.indexOf(Z.inputSource);if(lt===-1)return;let St=y[lt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||o),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<y.length;Z++){let lt=v[Z];lt!==null&&(v[Z]=null,y[Z].disconnect(lt))}R=null,N=null,x.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,M=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",O),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new je(d.framebufferWidth,d.framebufferHeight,{format:An,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,St=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Os:Cs,St=m.stencil?Ns:jn);let ut={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new je(u.textureWidth,u.textureHeight,{format:An,type:Kn,depthTexture:new Vs(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Z){for(let lt=0;lt<Z.removed.length;lt++){let St=Z.removed[lt],Y=v.indexOf(St);Y>=0&&(v[Y]=null,y[Y].disconnect(St))}for(let lt=0;lt<Z.added.length;lt++){let St=Z.added[lt],Y=v.indexOf(St);if(Y===-1){for(let Et=0;Et<y.length;Et++)if(Et>=v.length){v.push(St),Y=Et;break}else if(v[Et]===null){v[Et]=St,Y=Et;break}if(Y===-1)break}let ut=y[Y];ut&&ut.connect(St)}}let k=new U,tt=new U;function q(Z,lt,St){k.setFromMatrixPosition(lt.matrixWorld),tt.setFromMatrixPosition(St.matrixWorld);let Y=k.distanceTo(tt),ut=lt.projectionMatrix.elements,Et=St.projectionMatrix.elements,yt=ut[14]/(ut[10]-1),Gt=ut[14]/(ut[10]+1),j=(ut[9]+1)/ut[5],rt=(ut[9]-1)/ut[5],P=(ut[8]-1)/ut[0],Rt=(Et[8]+1)/Et[0],ot=yt*P,wt=yt*Rt,dt=Y/(-P+Rt),Bt=dt*-P;if(lt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Bt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ut[10]===-1)Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Mt=yt+dt,I=Gt+dt,S=ot-Bt,H=wt+(Y-Bt),J=j*Gt/I*Mt,et=rt*Gt/I*Mt;Z.projectionMatrix.makePerspective(S,H,J,et,Mt,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function st(Z,lt){lt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(lt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let lt=Z.near,St=Z.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(St=x.depthFar)),_.near=w.near=A.near=lt,_.far=w.far=A.far=St,(R!==_.near||N!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,N=_.far),A.layers.mask=Z.layers.mask|2,w.layers.mask=Z.layers.mask|4,_.layers.mask=A.layers.mask|w.layers.mask;let Y=Z.parent,ut=_.cameras;st(_,Y);for(let Et=0;Et<ut.length;Et++)st(ut[Et],Y);ut.length===2?q(_,A,w):_.projectionMatrix.copy(A.projectionMatrix),at(Z,_,Y)};function at(Z,lt,St){St===null?Z.matrix.copy(lt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(lt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(lt.projectionMatrix),Z.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let ft=null;function Nt(Z,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Y=!1;St.length!==_.cameras.length&&(_.cameras.length=0,Y=!0);for(let Et=0;Et<St.length;Et++){let yt=St[Et],Gt=null;if(d!==null)Gt=d.getViewport(yt);else{let rt=f.getViewSubImage(u,yt);Gt=rt.viewport,Et===0&&(t.setRenderTargetTextures(M,rt.colorTexture,u.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(M))}let j=b[Et];j===void 0&&(j=new Be,j.layers.enable(Et),j.viewport=new ye,b[Et]=j),j.matrix.fromArray(yt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(yt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Et===0&&(_.matrix.copy(j.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Y===!0&&_.cameras.push(j)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let Et=f.getDepthInformation(St[0]);Et&&Et.isValid&&Et.texture&&x.init(t,Et,s.renderState)}}for(let St=0;St<y.length;St++){let Y=v[St],ut=y[St];Y!==null&&ut!==void 0&&ut.update(Y,lt,c||o)}ft&&ft(Z,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}let Vt=new Zu;Vt.setAnimationLoop(Nt),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},Xi=new fn,nv=new Qt;function iv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$u(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(nv.makeRotationFromEuler(Xi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let v=y.program;n.uniformBlockBinding(M,v)}function c(M,y){let v=s[M.id];v===void 0&&(g(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let L=y.program;n.updateUBOMapping(M,L);let T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function h(M){let y=f();M.__bindingPointIndex=y;let v=i.createBuffer(),L=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let y=s[M.id],v=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=v.length;T<A;T++){let w=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,_=w.length;b<_;b++){let R=w[b];if(d(R,T,b,L)===!0){let N=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],O=0;for(let G=0;G<D.length;G++){let k=D[G],tt=x(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+O,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,O),O+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,v,L){let T=M.value,A=y+"_"+v;if(L[A]===void 0)return typeof T=="number"||typeof T=="boolean"?L[A]=T:L[A]=T.clone(),!0;{let w=L[A];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return L[A]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(M){let y=M.uniforms,v=0,L=16;for(let A=0,w=y.length;A<w;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let _=0,R=b.length;_<R;_++){let N=b[_],D=Array.isArray(N.value)?N.value:[N.value];for(let O=0,G=D.length;O<G;O++){let k=D[O],tt=x(k),q=v%L,st=q%tt.boundary,at=q+st;v+=st,at!==0&&L-at<tt.storage&&(v+=L-at),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=tt.storage}}}let T=v%L;return T>0&&(v+=L-T),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var No=class{constructor(t={}){let{canvas:e=lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=bi,this.toneMappingExposure=1;let v=this,L=!1,T=0,A=0,w=null,b=-1,_=null,R=new ye,N=new ye,D=null,O=new Dt(0),G=0,k=e.width,tt=e.height,q=1,st=null,at=null,ft=new ye(0,0,k,tt),Nt=new ye(0,0,k,tt),Vt=!1,Z=new Ki,lt=!1,St=!1,Y=new Qt,ut=new Qt,Et=new U,yt=new ye,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function rt(){return w===null?q:1}let P=n;function Rt(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),P===null){let B="webgl2";if(P=Rt(B,E),P===null)throw Rt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ot,wt,dt,Bt,Mt,I,S,H,J,et,K,Ct,mt,bt,Jt,ct,Tt,zt,kt,At,Kt,$t,he,F;function gt(){ot=new yg(P),ot.init(),$t=new jx(P,ot),wt=new pg(P,ot,t,$t),dt=new Zx(P,ot),wt.reverseDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),Bt=new Sg(P),Mt=new Ox,I=new Kx(P,ot,dt,Mt,wt,$t,Bt),S=new gg(v),H=new _g(v),J=new Ip(P),he=new fg(P,J),et=new Mg(P,J,Bt,he),K=new wg(P,et,J,Bt),kt=new Eg(P,wt,I),ct=new mg(Mt),Ct=new Nx(v,S,H,ot,wt,he,ct),mt=new iv(v,Mt),bt=new Bx,Jt=new Wx(ot),zt=new ug(v,S,H,dt,K,d,l),Tt=new Yx(v,K,wt),F=new sv(P,Bt,wt,dt),At=new dg(P,ot,Bt),Kt=new bg(P,ot,Bt),Bt.programs=Ct.programs,v.capabilities=wt,v.extensions=ot,v.properties=Mt,v.renderLists=bt,v.shadowMap=Tt,v.state=dt,v.info=Bt}gt();let $=new tc(v,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(k,tt,!1))},this.getSize=function(E){return E.set(k,tt)},this.setSize=function(E,B,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,tt=B,e.width=Math.floor(E*q),e.height=Math.floor(B*q),W===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(k*q,tt*q).floor()},this.setDrawingBufferSize=function(E,B,W){k=E,tt=B,q=W,e.width=Math.floor(E*W),e.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,B,W,X){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,B,W,X),dt.viewport(R.copy(ft).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,B,W,X){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,B,W,X),dt.scissor(N.copy(Nt).multiplyScalar(q).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(E){dt.setScissorTest(Vt=E)},this.setOpaqueSort=function(E){st=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let z=!1;if(w!==null){let ht=w.texture.format;z=ht===Cc||ht===Rc||ht===Ac}if(z){let ht=w.texture.type,vt=ht===Kn||ht===jn||ht===Er||ht===Ns||ht===wc||ht===Tc,It=zt.getClearColor(),Pt=zt.getClearAlpha(),Ht=It.r,qt=It.g,Lt=It.b;vt?(g[0]=Ht,g[1]=qt,g[2]=Lt,g[3]=Pt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ht,x[1]=qt,x[2]=Lt,x[3]=Pt,P.clearBufferiv(P.COLOR,0,x))}else X|=P.COLOR_BUFFER_BIT}B&&(X|=P.DEPTH_BUFFER_BIT),W&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),bt.dispose(),Jt.dispose(),Mt.dispose(),S.dispose(),H.dispose(),K.dispose(),he.dispose(),F.dispose(),Ct.dispose(),$.dispose(),$.removeEventListener("sessionstart",mh),$.removeEventListener("sessionend",gh),zi.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=Bt.autoReset,B=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,z=Tt.type;gt(),Bt.autoReset=E,Tt.enabled=B,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=z}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){let B=E.target;B.removeEventListener("dispose",Xt),_e(B)}function _e(E){We(E),Mt.remove(E)}function We(E){let B=Mt.get(E).programs;B!==void 0&&(B.forEach(function(W){Ct.releaseProgram(W)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,z,ht){B===null&&(B=Gt);let vt=z.isMesh&&z.matrixWorld.determinant()<0,It=sd(E,B,W,X,z);dt.setMaterial(X,vt);let Pt=W.index,Ht=1;if(X.wireframe===!0){if(Pt=et.getWireframeAttribute(W),Pt===void 0)return;Ht=2}let qt=W.drawRange,Lt=W.attributes.position,te=qt.start*Ht,ue=(qt.start+qt.count)*Ht;ht!==null&&(te=Math.max(te,ht.start*Ht),ue=Math.min(ue,(ht.start+ht.count)*Ht)),Pt!==null?(te=Math.max(te,0),ue=Math.min(ue,Pt.count)):Lt!=null&&(te=Math.max(te,0),ue=Math.min(ue,Lt.count));let fe=ue-te;if(fe<0||fe===1/0)return;he.setup(z,X,It,W,Pt);let en,ne=At;if(Pt!==null&&(en=J.get(Pt),ne=Kt,ne.setIndex(en)),z.isMesh)X.wireframe===!0?(dt.setLineWidth(X.wireframeLinewidth*rt()),ne.setMode(P.LINES)):ne.setMode(P.TRIANGLES);else if(z.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),dt.setLineWidth(Ut*rt()),z.isLineSegments?ne.setMode(P.LINES):z.isLineLoop?ne.setMode(P.LINE_LOOP):ne.setMode(P.LINE_STRIP)}else z.isPoints?ne.setMode(P.POINTS):z.isSprite&&ne.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ne.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ne.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ut=z._multiDrawStarts,Hn=z._multiDrawCounts,ie=z._multiDrawCount,Sn=Pt?J.get(Pt).bytesPerElement:1,cs=Mt.get(X).currentProgram.getUniforms();for(let an=0;an<ie;an++)cs.setValue(P,"_gl_DrawID",an),ne.render(Ut[an]/Sn,Hn[an])}else if(z.isInstancedMesh)ne.renderInstances(te,fe,z.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Hn=Math.min(W.instanceCount,Ut);ne.renderInstances(te,fe,Hn)}else ne.render(te,fe)};function oe(E,B,W){E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=ze,E.needsUpdate=!0,Yr(E,B,W),E.side=Ei,E.needsUpdate=!0,Yr(E,B,W),E.side=Ke):Yr(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),p=Jt.get(W),p.init(B),y.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let vt=0;vt<ht.length;vt++){let It=ht[vt];oe(It,W,z),X.add(It)}else oe(ht,W,z),X.add(ht)}),y.pop(),p=null,X},this.compileAsync=function(E,B,W=null){let X=this.compile(E,B,W);return new Promise(z=>{function ht(){if(X.forEach(function(vt){Mt.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){z(E);return}setTimeout(ht,10)}ot.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let bn=null;function kn(E){bn&&bn(E)}function mh(){zi.stop()}function gh(){zi.start()}let zi=new Zu;zi.setAnimationLoop(kn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){bn=E,$.setAnimationLoop(E),E===null?zi.stop():zi.start()},$.addEventListener("sessionstart",mh),$.addEventListener("sessionend",gh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,w),p=Jt.get(E,y.length),p.init(B),y.push(p),ut.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(ut),St=this.localClippingEnabled,lt=ct.init(this.clippingPlanes,St),m=bt.get(E,M.length),m.init(),M.push(m),$.enabled===!0&&$.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&ba(ht,B,-1/0,v.sortObjects)}ba(E,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(st,at),j=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,j&&zt.addToRenderList(m,E),this.info.render.frame++,lt===!0&&ct.beginShadows();let W=p.state.shadowsArray;Tt.render(W,E,B),lt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ht=B.cameras;if(z.length>0)for(let vt=0,It=ht.length;vt<It;vt++){let Pt=ht[vt];vh(X,z,E,Pt)}j&&zt.render(E);for(let vt=0,It=ht.length;vt<It;vt++){let Pt=ht[vt];xh(m,E,Pt,Pt.viewport)}}else z.length>0&&vh(X,z,E,B),j&&zt.render(E),xh(m,E,B);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(v,E,B),he.resetDefaultState(),b=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],lt===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ba(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){X&&yt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ut);let vt=K.update(E),It=E.material;It.visible&&m.push(E,vt,It,W,yt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){let vt=K.update(E),It=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),yt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),yt.copy(vt.boundingSphere.center)),yt.applyMatrix4(E.matrixWorld).applyMatrix4(ut)),Array.isArray(It)){let Pt=vt.groups;for(let Ht=0,qt=Pt.length;Ht<qt;Ht++){let Lt=Pt[Ht],te=It[Lt.materialIndex];te&&te.visible&&m.push(E,vt,te,W,yt.z,Lt)}}else It.visible&&m.push(E,vt,It,W,yt.z,null)}}let ht=E.children;for(let vt=0,It=ht.length;vt<It;vt++)ba(ht[vt],B,W,X)}function xh(E,B,W,X){let z=E.opaque,ht=E.transmissive,vt=E.transparent;p.setupLightsView(W),lt===!0&&ct.setGlobalState(v.clippingPlanes,W),X&&dt.viewport(R.copy(X)),z.length>0&&qr(z,B,W),ht.length>0&&qr(ht,B,W),vt.length>0&&qr(vt,B,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function vh(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new je(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Pn:Kn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let ht=p.state.transmissionRenderTarget[X.id],vt=X.viewport||R;ht.setSize(vt.z,vt.w);let It=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(O),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),j&&zt.render(W);let Pt=v.toneMapping;v.toneMapping=bi;let Ht=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),lt===!0&&ct.setGlobalState(v.clippingPlanes,X),qr(E,W,X),I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht),ot.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Lt=0,te=B.length;Lt<te;Lt++){let ue=B[Lt],fe=ue.object,en=ue.geometry,ne=ue.material,Ut=ue.group;if(ne.side===Ke&&fe.layers.test(X.layers)){let Hn=ne.side;ne.side=ze,ne.needsUpdate=!0,_h(fe,W,X,en,ne,Ut),ne.side=Hn,ne.needsUpdate=!0,qt=!0}}qt===!0&&(I.updateMultisampleRenderTarget(ht),I.updateRenderTargetMipmap(ht))}v.setRenderTarget(It),v.setClearColor(O,G),Ht!==void 0&&(X.viewport=Ht),v.toneMapping=Pt}function qr(E,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ht=E.length;z<ht;z++){let vt=E[z],It=vt.object,Pt=vt.geometry,Ht=X===null?vt.material:X,qt=vt.group;It.layers.test(W.layers)&&_h(It,B,W,Pt,Ht,qt)}}function _h(E,B,W,X,z,ht){E.onBeforeRender(v,B,W,X,z,ht),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,B,W,X,E,ht),z.transparent===!0&&z.side===Ke&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,v.renderBufferDirect(W,B,X,z,E,ht),z.side=Ei,z.needsUpdate=!0,v.renderBufferDirect(W,B,X,z,E,ht),z.side=Ke):v.renderBufferDirect(W,B,X,z,E,ht),E.onAfterRender(v,B,W,X,z,ht)}function Yr(E,B,W){B.isScene!==!0&&(B=Gt);let X=Mt.get(E),z=p.state.lights,ht=p.state.shadowsArray,vt=z.state.version,It=Ct.getParameters(E,z.state,ht,B,W),Pt=Ct.getProgramCacheKey(It),Ht=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Xt),Ht=new Map,X.programs=Ht);let qt=Ht.get(Pt);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===vt)return Mh(E,It),qt}else It.uniforms=Ct.getUniforms(E),E.onBeforeCompile(It,v),qt=Ct.acquireProgram(It,Pt),Ht.set(Pt,qt),X.uniforms=It.uniforms;let Lt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),Mh(E,It),X.needsLights=od(E),X.lightsStateVersion=vt,X.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function yh(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Ps.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Mh(E,B){let W=Mt.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function sd(E,B,W,X,z){B.isScene!==!0&&(B=Gt),I.resetTextureUnits();let ht=B.fog,vt=X.isMeshStandardMaterial?B.environment:null,It=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:$s,Pt=(X.isMeshStandardMaterial?H:S).get(X.envMap||vt),Ht=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color,fe=bi;X.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(fe=v.toneMapping);let en=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=en!==void 0?en.length:0,Ut=Mt.get(X),Hn=p.state.lights;if(lt===!0&&(St===!0||E!==_)){let gn=E===_&&X.id===b;ct.setState(X,E,gn)}let ie=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Hn.state.version||Ut.outputColorSpace!==It||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Pt||X.fog===!0&&Ut.fog!==ht||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==Ht||Ut.vertexTangents!==qt||Ut.morphTargets!==Lt||Ut.morphNormals!==te||Ut.morphColors!==ue||Ut.toneMapping!==fe||Ut.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ut.__version=X.version);let Sn=Ut.currentProgram;ie===!0&&(Sn=Yr(X,B,z));let cs=!1,an=!1,lr=!1,de=Sn.getUniforms(),Dn=Ut.uniforms;if(dt.useProgram(Sn.program)&&(cs=!0,an=!0,lr=!0),X.id!==b&&(b=X.id,an=!0),cs||_!==E){dt.buffers.depth.getReversed()?(Y.copy(E.projectionMatrix),hp(Y),up(Y),de.setValue(P,"projectionMatrix",Y)):de.setValue(P,"projectionMatrix",E.projectionMatrix),de.setValue(P,"viewMatrix",E.matrixWorldInverse);let fi=de.map.cameraPosition;fi!==void 0&&fi.setValue(P,Et.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&de.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&de.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,an=!0,lr=!0)}if(z.isSkinnedMesh){de.setOptional(P,z,"bindMatrix"),de.setOptional(P,z,"bindMatrixInverse");let gn=z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),de.setValue(P,"boneTexture",gn.boneTexture,I))}z.isBatchedMesh&&(de.setOptional(P,z,"batchingTexture"),de.setValue(P,"batchingTexture",z._matricesTexture,I),de.setOptional(P,z,"batchingIdTexture"),de.setValue(P,"batchingIdTexture",z._indirectTexture,I),de.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&de.setValue(P,"batchingColorTexture",z._colorsTexture,I));let cr=W.morphAttributes;if((cr.position!==void 0||cr.normal!==void 0||cr.color!==void 0)&&kt.update(z,W,Sn),(an||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,de.setValue(P,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Dn.envMap.value=Pt,Dn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),an&&(de.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&rd(Dn,lr),ht&&X.fog===!0&&mt.refreshFogUniforms(Dn,ht),mt.refreshMaterialUniforms(Dn,X,q,tt,p.state.transmissionRenderTarget[E.id]),Ps.upload(P,yh(Ut),Dn,I)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ps.upload(P,yh(Ut),Dn,I),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&de.setValue(P,"center",z.center),de.setValue(P,"modelViewMatrix",z.modelViewMatrix),de.setValue(P,"normalMatrix",z.normalMatrix),de.setValue(P,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let gn=X.uniformsGroups;for(let fi=0,di=gn.length;fi<di;fi++){let bh=gn[fi];F.update(bh,Sn),F.bind(bh,Sn)}}return Sn}function rd(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function od(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,B,W){Mt.get(E.texture).__webglTexture=B,Mt.get(E.depthTexture).__webglTexture=W;let X=Mt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let W=Mt.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){w=E,T=B,A=W;let X=!0,z=null,ht=!1,vt=!1;if(E){let Pt=Mt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(P.FRAMEBUFFER,null),X=!1;else if(Pt.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Pt.__hasExternalTextures)I.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);let qt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?z=qt[B][W]:z=qt[B],ht=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?z=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?z=qt[W]:z=qt,R.copy(E.viewport),N.copy(E.scissor),D=E.scissorTest}else R.copy(ft).multiplyScalar(q).floor(),N.copy(Nt).multiplyScalar(q).floor(),D=Vt;if(dt.bindFramebuffer(P.FRAMEBUFFER,z)&&X&&dt.drawBuffers(E,z),dt.viewport(R),dt.scissor(N),dt.setScissorTest(D),ht){let Pt=Mt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,W)}else if(vt){let Pt=Mt.get(E.texture),Ht=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pt.__webglTexture,W||0,Ht)}b=-1},this.readRenderTargetPixels=function(E,B,W,X,z,ht,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(It=It[vt]),It){dt.bindFramebuffer(P.FRAMEBUFFER,It);try{let Pt=E.texture,Ht=Pt.format,qt=Pt.type;if(!wt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z&&P.readPixels(B,W,X,z,$t.convert(Ht),$t.convert(qt),ht)}finally{let Pt=w!==null?Mt.get(w).__webglFramebuffer:null;dt.bindFramebuffer(P.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,z,ht,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(It=It[vt]),It){let Pt=E.texture,Ht=Pt.format,qt=Pt.type;if(!wt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-z){dt.bindFramebuffer(P.FRAMEBUFFER,It);let Lt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.bufferData(P.PIXEL_PACK_BUFFER,ht.byteLength,P.STREAM_READ),P.readPixels(B,W,X,z,$t.convert(Ht),$t.convert(qt),0);let te=w!==null?Mt.get(w).__webglFramebuffer:null;dt.bindFramebuffer(P.FRAMEBUFFER,te);let ue=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await cp(P,ue,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Lt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ht),P.deleteBuffer(Lt),P.deleteSync(ue),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-W),z=Math.floor(E.image.width*X),ht=Math.floor(E.image.height*X),vt=B!==null?B.x:0,It=B!==null?B.y:0;I.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,vt,It,z,ht),dt.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,X=null,z=0){E.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let ht,vt,It,Pt,Ht,qt,Lt,te,ue,fe=E.isCompressedTexture?E.mipmaps[z]:E.image;W!==null?(ht=W.max.x-W.min.x,vt=W.max.y-W.min.y,It=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,Ht=W.min.y,qt=W.isBox3?W.min.z:0):(ht=fe.width,vt=fe.height,It=fe.depth||1,Pt=0,Ht=0,qt=0),X!==null?(Lt=X.x,te=X.y,ue=X.z):(Lt=0,te=0,ue=0);let en=$t.convert(B.format),ne=$t.convert(B.type),Ut;B.isData3DTexture?(I.setTexture3D(B,0),Ut=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),Ut=P.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),Ut=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Hn=P.getParameter(P.UNPACK_ROW_LENGTH),ie=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Sn=P.getParameter(P.UNPACK_SKIP_PIXELS),cs=P.getParameter(P.UNPACK_SKIP_ROWS),an=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,fe.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,fe.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ht),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qt);let lr=E.isDataArrayTexture||E.isData3DTexture,de=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Dn=Mt.get(E),cr=Mt.get(B),gn=Mt.get(Dn.__renderTarget),fi=Mt.get(cr.__renderTarget);dt.bindFramebuffer(P.READ_FRAMEBUFFER,gn.__webglFramebuffer),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let di=0;di<It;di++)lr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,z,qt+di),E.isDepthTexture?(de&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,z,ue+di),P.blitFramebuffer(Pt,Ht,ht,vt,Lt,te,ht,vt,P.DEPTH_BUFFER_BIT,P.NEAREST)):de?P.copyTexSubImage3D(Ut,z,Lt,te,ue+di,Pt,Ht,ht,vt):P.copyTexSubImage2D(Ut,z,Lt,te,ue+di,Pt,Ht,ht,vt);dt.bindFramebuffer(P.READ_FRAMEBUFFER,null),dt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else de?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ut,z,Lt,te,ue,ht,vt,It,en,ne,fe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Ut,z,Lt,te,ue,ht,vt,It,en,fe.data):P.texSubImage3D(Ut,z,Lt,te,ue,ht,vt,It,en,ne,fe):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,z,Lt,te,ht,vt,en,ne,fe.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,z,Lt,te,fe.width,fe.height,en,fe.data):P.texSubImage2D(P.TEXTURE_2D,z,Lt,te,ht,vt,en,ne,fe);P.pixelStorei(P.UNPACK_ROW_LENGTH,Hn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ie),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Sn),P.pixelStorei(P.UNPACK_SKIP_ROWS,cs),P.pixelStorei(P.UNPACK_SKIP_IMAGES,an),z===0&&B.generateMipmaps&&P.generateMipmap(Ut),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,X=null,z=0){return E.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,W,X,z)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){T=0,A=0,w=null,dt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}},Oo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ci=class extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,h=hn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new Qt,Su=new Qt,go=[],Eu=new un,rv=new Qt,pr=new Ft,mr=new Rn,Ii=class extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Eu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),mr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Su.multiplyMatrices(n,Es),pr.matrixWorld=Su,pr.raycast(t,go);for(let o=0,a=go.length;o<a;o++){let l=go[o];l.instanceId=r,l.object=this,e.push(l)}go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(s*this.count),s,this.count,Nr,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Tr=class extends Ye{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,l=new Qt;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(De(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ar=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ec=class extends Ar{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var xo=new U,Ka=new Uc,ja=new Uc,Qa=new Uc,Ws=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),c=xo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ka.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),ja.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),Qa.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ja.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Qa.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ka.calc(l),ja.calc(l),Qa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ov(i,t){let e=1-i;return e*e*t}function av(i,t){return 2*(1-i)*i*t}function lv(i,t){return i*i*t}function Mr(i,t,e,n){return ov(i,t)+av(i,e)+lv(i,n)}function cv(i,t){let e=1-i;return e*e*e*t}function hv(i,t){let e=1-i;return 3*e*e*i*t}function uv(i,t){return 3*(1-i)*i*i*t}function fv(i,t){return i*i*i*t}function br(i,t,e,n,s){return cv(i,t)+hv(i,e)+uv(i,n)+fv(i,s)}var Fo=class extends yn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nc=class extends yn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends yn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ic=class extends yn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends yn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends yn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,s.x,r.x,o.x),Mr(t,s.y,r.y,o.y),Mr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(wu(a,l.x,c.x,h.x,f.x),wu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:Ws,CubicBezierCurve:Fo,CubicBezierCurve3:nc,EllipseCurve:Ar,LineCurve:Bo,LineCurve3:ic,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:Ho}),sc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vo[s.type]().fromJSON(s))}return this}},Rr=class extends sc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bo(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zo(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Fo(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ar(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ji=class i extends se{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new U,u=new nt,d=new U,g=new U,x=new U,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){let y=n+M*h*s,v=Math.sin(y),L=Math.cos(y);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*v,f.y=t[T].y,f.z=t[T].x*L,o.push(f.x,f.y,f.z),u.x=M/e,u.y=T/(t.length-1),a.push(u.x,u.y);let A=l[3*T+0]*v,w=l[3*T+1],b=l[3*T+0]*L;c.push(A,w,b)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let v=y+M*t.length,L=v,T=v+t.length,A=v+t.length+1,w=v+1;r.push(L,T,w),r.push(A,w,T)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Go=class i extends ji{constructor(t=1,e=1,n=4,s=8){let r=new Rr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Xs=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},nn=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(d,2));function M(){let v=new U,L=new U,T=0,A=(e-t)/n;for(let w=0;w<=r;w++){let b=[],_=w/r,R=_*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,O=D*l+a,G=Math.sin(O),k=Math.cos(O);L.x=R*G,L.y=-_*n+m,L.z=R*k,f.push(L.x,L.y,L.z),v.set(G,A,k).normalize(),u.push(v.x,v.y,v.z),d.push(D,1-_),b.push(g++)}x.push(b)}for(let w=0;w<s;w++)for(let b=0;b<r;b++){let _=x[b][w],R=x[b+1][w],N=x[b+1][w+1],D=x[b][w+1];(t>0||b!==0)&&(h.push(_,R,D),T+=3),(e>0||b!==r-1)&&(h.push(R,N,D),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){let L=g,T=new nt,A=new U,w=0,b=v===!0?t:e,_=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,m*_,0),u.push(0,_,0),d.push(.5,.5),g++;let R=g;for(let N=0;N<=s;N++){let O=N/s*l+a,G=Math.cos(O),k=Math.sin(O);A.x=b*k,A.y=m*_,A.z=b*G,f.push(A.x,A.y,A.z),u.push(0,_,0),T.x=G*.5+.5,T.y=k*.5*_+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){let D=L+N,O=R+N;v===!0?h.push(O,O+1,D):h.push(O+1,O,D),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class i extends nn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new U,v=new U,L=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],v),d(e[T+2],L),l(y,v,L,M)}function l(M,y,v,L){let T=L+1,A=[];for(let w=0;w<=T;w++){A[w]=[];let b=M.clone().lerp(v,w/T),_=y.clone().lerp(v,w/T),R=T-w;for(let N=0;N<=R;N++)N===0&&w===T?A[w][N]=b:A[w][N]=b.clone().lerp(_,N/R)}for(let w=0;w<T;w++)for(let b=0;b<2*(T-w)-1;b++){let _=Math.floor(b/2);b%2===0?(u(A[w][_+1]),u(A[w+1][_]),u(A[w][_])):(u(A[w][_+1]),u(A[w+1][_+1]),u(A[w+1][_]))}}function c(M){let y=new U;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new U;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=m(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(v,1-L)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],L=o[M+4],T=Math.max(y,v,L),A=Math.min(y,v,L);T>.9&&A<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let M=new U,y=new U,v=new U,L=new U,T=new nt,A=new nt,w=new nt;for(let b=0,_=0;b<r.length;b+=9,_+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),T.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),w.set(o[_+4],o[_+5]),L.copy(M).add(y).add(v).divideScalar(3);let R=m(L);x(T,_+0,M,R),x(A,_+2,y,R),x(w,_+4,v,R)}}function x(M,y,v,L){L<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ei=class extends Rr{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Rr().fromJSON(s))}return this}},dv={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=tf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,d;if(n&&(r=vv(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)f=i[g],u=i[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Cr(r,o,e,a,l,d,0),o}};function tf(i,t,e,n,s){let r,o;if(s===Cv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Tu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Tu(r,i[r],i[r+1],o);return o&&ia(o,o.next)&&(Pr(o),o=o.next),o}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ia(e,e.next)||me(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Cr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Sv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?mv(i,n,s,r):pv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Pr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=gv(ts(i),t,e),Cr(i,t,e,n,s,r,2)):o===2&&xv(i,t,e,n,s,r):Cr(ts(i),t,e,n,s,r,1);break}}}function pv(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&As(s,a,r,l,o,c,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function mv(i,t,e,n){let s=i.prev,r=i,o=i.next;if(me(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,m=h>f?h>u?h:u:f>u?f:u,p=rc(d,g,t,e,n),M=rc(x,m,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=M;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&As(a,h,l,f,c,u,y.x,y.y)&&me(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,h,l,f,c,u,v.x,v.y)&&me(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&As(a,h,l,f,c,u,y.x,y.y)&&me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&As(a,h,l,f,c,u,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function gv(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ia(s,r)&&ef(s,n,n.next,r)&&Ir(s,r)&&Ir(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Pr(n),Pr(n.next),n=i=r),n=n.next}while(n!==i);return ts(n)}function xv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tv(o,a)){let l=nf(o,a);o=ts(o,o.next),l=ts(l,l.next),Cr(o,t,e,n,s,r,0),Cr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vv(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=tf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(wv(c));for(s.sort(_v),r=0;r<s.length;r++)e=yv(s[r],e);return e}function _v(i,t){return i.x-t.x}function yv(i,t){let e=Mv(i,t);if(!e)return t;let n=nf(e,i);return ts(n,n.next),ts(e,e.next)}function Mv(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ir(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&bv(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function bv(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function Sv(i,t,e,n){let s=i;do s.z===0&&(s.z=rc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ev(s)}function Ev(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function rc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function As(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Tv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Av(i,t)&&(Ir(i,t)&&Ir(t,i)&&Rv(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||ia(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ia(i,t){return i.x===t.x&&i.y===t.y}function ef(i,t,e,n){let s=_o(me(i,t,e)),r=_o(me(i,t,n)),o=_o(me(e,n,i)),a=_o(me(e,n,t));return!!(s!==r&&o!==a||s===0&&vo(i,e,t)||r===0&&vo(i,n,t)||o===0&&vo(e,i,n)||a===0&&vo(e,t,n))}function vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _o(i){return i>0?1:i<0?-1:0}function Av(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ir(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function Rv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nf(i,t){let e=new oc(i.i,i.x,i.y),n=new oc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Tu(i,t,e,n){let s=new oc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Si=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Au(t),Ru(n,t);let o=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ru(n,e[l]);let a=dv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Au(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ru(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qs=class i extends se{constructor(t=new ei([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Iv,y,v=!1,L,T,A,w;p&&(y=p.getSpacedPoints(h),v=!0,u=!1,L=p.computeFrenetFrames(h,!1),T=new U,A=new U,w=new U),u||(m=0,d=0,g=0,x=0);let b=a.extractPoints(c),_=b.shape,R=b.holes;if(!Si.isClockWise(_)){_=_.reverse();for(let j=0,rt=R.length;j<rt;j++){let P=R[j];Si.isClockWise(P)&&(R[j]=P.reverse())}}let D=Si.triangulateShape(_,R),O=_;for(let j=0,rt=R.length;j<rt;j++){let P=R[j];_=_.concat(P)}function G(j,rt,P){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(rt,P)}let k=_.length,tt=D.length;function q(j,rt,P){let Rt,ot,wt,dt=j.x-rt.x,Bt=j.y-rt.y,Mt=P.x-j.x,I=P.y-j.y,S=dt*dt+Bt*Bt,H=dt*I-Bt*Mt;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(S),et=Math.sqrt(Mt*Mt+I*I),K=rt.x-Bt/J,Ct=rt.y+dt/J,mt=P.x-I/et,bt=P.y+Mt/et,Jt=((mt-K)*I-(bt-Ct)*Mt)/(dt*I-Bt*Mt);Rt=K+dt*Jt-j.x,ot=Ct+Bt*Jt-j.y;let ct=Rt*Rt+ot*ot;if(ct<=2)return new nt(Rt,ot);wt=Math.sqrt(ct/2)}else{let J=!1;dt>Number.EPSILON?Mt>Number.EPSILON&&(J=!0):dt<-Number.EPSILON?Mt<-Number.EPSILON&&(J=!0):Math.sign(Bt)===Math.sign(I)&&(J=!0),J?(Rt=-Bt,ot=dt,wt=Math.sqrt(S)):(Rt=dt,ot=Bt,wt=Math.sqrt(S/2))}return new nt(Rt/wt,ot/wt)}let st=[];for(let j=0,rt=O.length,P=rt-1,Rt=j+1;j<rt;j++,P++,Rt++)P===rt&&(P=0),Rt===rt&&(Rt=0),st[j]=q(O[j],O[P],O[Rt]);let at=[],ft,Nt=st.concat();for(let j=0,rt=R.length;j<rt;j++){let P=R[j];ft=[];for(let Rt=0,ot=P.length,wt=ot-1,dt=Rt+1;Rt<ot;Rt++,wt++,dt++)wt===ot&&(wt=0),dt===ot&&(dt=0),ft[Rt]=q(P[Rt],P[wt],P[dt]);at.push(ft),Nt=Nt.concat(ft)}for(let j=0;j<m;j++){let rt=j/m,P=d*Math.cos(rt*Math.PI/2),Rt=g*Math.sin(rt*Math.PI/2)+x;for(let ot=0,wt=O.length;ot<wt;ot++){let dt=G(O[ot],st[ot],Rt);Y(dt.x,dt.y,-P)}for(let ot=0,wt=R.length;ot<wt;ot++){let dt=R[ot];ft=at[ot];for(let Bt=0,Mt=dt.length;Bt<Mt;Bt++){let I=G(dt[Bt],ft[Bt],Rt);Y(I.x,I.y,-P)}}}let Vt=g+x;for(let j=0;j<k;j++){let rt=u?G(_[j],Nt[j],Vt):_[j];v?(A.copy(L.normals[0]).multiplyScalar(rt.x),T.copy(L.binormals[0]).multiplyScalar(rt.y),w.copy(y[0]).add(A).add(T),Y(w.x,w.y,w.z)):Y(rt.x,rt.y,0)}for(let j=1;j<=h;j++)for(let rt=0;rt<k;rt++){let P=u?G(_[rt],Nt[rt],Vt):_[rt];v?(A.copy(L.normals[j]).multiplyScalar(P.x),T.copy(L.binormals[j]).multiplyScalar(P.y),w.copy(y[j]).add(A).add(T),Y(w.x,w.y,w.z)):Y(P.x,P.y,f/h*j)}for(let j=m-1;j>=0;j--){let rt=j/m,P=d*Math.cos(rt*Math.PI/2),Rt=g*Math.sin(rt*Math.PI/2)+x;for(let ot=0,wt=O.length;ot<wt;ot++){let dt=G(O[ot],st[ot],Rt);Y(dt.x,dt.y,f+P)}for(let ot=0,wt=R.length;ot<wt;ot++){let dt=R[ot];ft=at[ot];for(let Bt=0,Mt=dt.length;Bt<Mt;Bt++){let I=G(dt[Bt],ft[Bt],Rt);v?Y(I.x,I.y+y[h-1].y,y[h-1].x+P):Y(I.x,I.y,f+P)}}}Z(),lt();function Z(){let j=s.length/3;if(u){let rt=0,P=k*rt;for(let Rt=0;Rt<tt;Rt++){let ot=D[Rt];ut(ot[2]+P,ot[1]+P,ot[0]+P)}rt=h+m*2,P=k*rt;for(let Rt=0;Rt<tt;Rt++){let ot=D[Rt];ut(ot[0]+P,ot[1]+P,ot[2]+P)}}else{for(let rt=0;rt<tt;rt++){let P=D[rt];ut(P[2],P[1],P[0])}for(let rt=0;rt<tt;rt++){let P=D[rt];ut(P[0]+k*h,P[1]+k*h,P[2]+k*h)}}n.addGroup(j,s.length/3-j,0)}function lt(){let j=s.length/3,rt=0;St(O,rt),rt+=O.length;for(let P=0,Rt=R.length;P<Rt;P++){let ot=R[P];St(ot,rt),rt+=ot.length}n.addGroup(j,s.length/3-j,1)}function St(j,rt){let P=j.length;for(;--P>=0;){let Rt=P,ot=P-1;ot<0&&(ot=j.length-1);for(let wt=0,dt=h+m*2;wt<dt;wt++){let Bt=k*wt,Mt=k*(wt+1),I=rt+Rt+Bt,S=rt+ot+Bt,H=rt+ot+Mt,J=rt+Rt+Mt;Et(I,S,H,J)}}}function Y(j,rt,P){l.push(j),l.push(rt),l.push(P)}function ut(j,rt,P){yt(j),yt(rt),yt(P);let Rt=s.length/3,ot=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);Gt(ot[0]),Gt(ot[1]),Gt(ot[2])}function Et(j,rt,P,Rt){yt(j),yt(rt),yt(Rt),yt(rt),yt(P),yt(Rt);let ot=s.length/3,wt=M.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Gt(wt[0]),Gt(wt[1]),Gt(wt[3]),Gt(wt[1]),Gt(wt[2]),Gt(wt[3])}function yt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Gt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pv(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vo[s.type]().fromJSON(s)),new i(n,t.options)}},Iv={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-f),new nt(u,1-g),new nt(x,1-p)]:[new nt(a,1-l),new nt(h,1-f),new nt(d,1-g),new nt(m,1-p)]}};function Pv(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xo=class i extends Wo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Lr=class i extends Wo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},es=class i extends se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new U,g=new nt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,y=M,v=M+n+1,L=M+n+2,T=M+1;a.push(y,v,T),a.push(v,L,T)}}this.setIndex(a),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},qo=class i extends se{constructor(t=new ei([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;Si.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];Si.isClockWise(M)===!0&&(g[m]=M.reverse())}let x=Si.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){let M=x[m],y=M[0]+f,v=M[1]+f,L=M[2]+f;n.push(y,v,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Lv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ue=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,u=new U,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let T=L/e;f.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(T+v,1-y),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let y=h[p][M+1],v=h[p][M],L=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&d.push(y,v,T),(p!==n-1||l<Math.PI)&&d.push(v,L,T)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var dn=class i extends se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,f=new U,u=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Dr=class i extends se{constructor(t=new ko(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new nt,h=new U,f=[],u=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),M(),p()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],L=o.binormals[y];for(let T=0;T<=s;T++){let A=T/s*Math.PI*2,w=Math.sin(A),b=-Math.cos(A);l.x=b*v.x+w*L.x,l.y=b*v.y+w*L.y,l.z=b*v.z+w*L.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let L=(s+1)*(y-1)+(v-1),T=(s+1)*y+(v-1),A=(s+1)*y+v,w=(s+1)*(y-1)+v;g.push(L,T,w),g.push(T,A,w)}}function M(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ni=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Yo=class extends Ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function yo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ac=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,a=2*e-n;break;case Rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=t,l=2*n-e;break;case Rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+M*o[c+L]+y*o[l+L]+v*o[f+L];return r}},lc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},cc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ac(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ao:e=this.InterpolantFactoryMethodDiscrete;break;case Bl:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Dv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Bl;var ns=class extends In{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Ao;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends In{};hc.prototype.ValueTypeName="color";var uc=class extends In{};uc.prototype.ValueTypeName="number";var fc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},$o=class extends In{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends In{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ao;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends In{};dc.prototype.ValueTypeName="vector";var pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Uv=new pc,mc=class{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var tl=new Qt,Cu=new U,Iu=new U,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gc=class extends Jo{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Fs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ko=class extends Zo{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xc=class extends Jo{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var jo=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Nc="\\[\\]\\.:\\/",Nv=new RegExp("["+Nc+"]","g"),Oc="[^"+Nc+"]",Ov="[^"+Nc.replace("\\.","")+"]",Fv=/((?:WC+[\/:])*)/.source.replace("WC",Oc),Bv=/(WCOD+)?/.source.replace("WCOD",Ov),zv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oc),kv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oc),Hv=new RegExp("^"+Fv+Bv+zv+kv+"$"),Vv=["material","materials","bones","map"],vc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nv,"")}static parseTrackName(t){let e=Hv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=vc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Pu=new Qt,Qo=class{constructor(t,e,n=0,s=1/0){this.ray=new zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(Lu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_c(t[s],this,n,e);return n.sort(Lu),n}};function Lu(i,t){return i.distance-t.distance}function _c(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_c(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yc);function Fc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new se,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=sf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let g=sf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function sf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new we(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let x=h.getComponent(u,g);a.setComponent(u+f,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Pi=["January","February","March","April","May","June","July","August","September","October","November","December"],of=[31,28,31,30,31,30,31,31,30,31,30,31],Bc=Date.UTC(2027,0,1),Zt=Math.PI/6,Ln=1.15,Gv=[[4.8,2],[5.95,3],[7.1,3],[8.85,4],[10,5],[11.15,5],[12.9,6]],Ne=[3.87,7.975,12.025],Js=.14,af=.21,Li=.9,lf=14.05,rf=.36;function Di(i){let t=Math.min(1,Math.max(0,(i-3.7)/10.4)),e=t*t*(3-2*t);return .8-.64*(t*.6+e*.4)}var le=[];for(let i=0,t=0;i<12;i++){let e=i*Zt,n=[...Gv],s=of[i]-28;s&&n.push([lf,s,!0]);let r=1;n.forEach(([o,a,l],c)=>{let h=l?e+Zt/2-a*.53/o:e+rf/o,f=l?e+Zt/2+a*.53/o:e+Zt-rf/o;for(let u=0;u<a;u++,r++,t++){let d=(f-h)/a,g=f-d*(u+.5);le.push({day:t,m:i,d:r,ring:c,r:o,y:Di(o-Ln/2)+.012,a:g,half:d/2,x:o*Math.sin(g),z:-o*Math.cos(g),width:d*o})}})}var Wv=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Te(i){i=(i%(2*Math.PI)+2*Math.PI)%(2*Math.PI);let t=Math.floor(i/Zt)%12,e=Math.abs(i-(t+.5)*Zt),n=of[t]-28,s=n?(n*.53+.36)/lf:0;return 14.3+(n?1.05*(1-Wv(s,s+.085,e)):0)+.13*Math.sin(5*i+1)+.09*Math.sin(11*i+4)+.05*Math.sin(23*i)}function ii(i,t){let e=i-Te(t),n=Di(i);if(e<-.35)return n;if(e<.25){let s=(e+.35)/.6;return n+(.085-n)*s*s*(3-2*s)}return .085-(e-.25)*.115}function Ui(i){let t=i*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var os=i=>new Date(Bc+i*864e5);var Xv=new Ri(-1,1,1,-1,0,1),zc=class extends se{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}},qv=new zc,Ks=class{constructor(t){this._mesh=new Ft(qv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ni=17,js=4,Qs=5,cf=8,ra=`uniform highp sampler2D uTopZ; uniform sampler2D uTop, uAmb; uniform float uRays;
  vec2 fromTop(vec2 p){ return vec2(p.x,-p.y)*${(1/(2*Ni)).toFixed(8)}+.5; }
  float tall(vec2 p){ return ${js}.-${Qs}.*textureLod(uTopZ,fromTop(p),0.).r; }
  float hillAt(float r){ float t = clamp((r-3.7)/10.4,0.,1.); return .80-.64*(t*.6+t*t*(3.-2.*t)*.4); }
  vec4 follow(vec3 o, vec3 d){ float t = .05, was = 0.;
    for (int i = 0; i < 18; i++) { vec3 q = o+d*t; if (q.y > 3. || max(abs(q.x),abs(q.z)) > ${Ni-.1}) break;
      if (q.y < tall(q.xz)) { for (int j = 0; j < 4; j++) { float m = (was+t)*.5; vec3 h = o+d*m; if (h.y < tall(h.xz)) t = m; else was = m; } vec4 c = textureLod(uTop,fromTop((o+d*t).xz),0.); return vec4(c.rgb, c.a*smoothstep(9.,5.,t)); }
      was = t; t *= 1.33; } return vec4(0.); }`,kc=()=>{let i=new Ci(new Uint8Array([0,0,0,255]),1,1),t=new Ci(new Uint8Array([255,255,255,255]),1,1);return i.needsUpdate=t.needsUpdate=!0,{uTop:i,uTopZ:t,uAmb:i}},sa=class{constructor(t,e){this.isle=t;let n=e?512:1024,s=this.B=e?256:512,r=()=>new je(n,n,{type:Pn,depthTexture:new Vs(n,n,jn)}),o=()=>new je(s,s,{type:Pn,depthBuffer:!1});this.bare=r(),this.leafy=r(),this.back=o(),this.front=o(),this.none=kc(),this.stage=-1,this.stale=!0,this.wait=0;let a=this.cam=new Ri(-Ni,Ni,Ni,-Ni,0,Qs);a.position.set(0,js,0),a.up.set(0,0,-1),a.lookAt(0,0,0),this.quad=new Ks(new Se({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{a:{value:this.bare.texture},az:{value:this.bare.depthTexture},b:{value:this.leafy.texture},bz:{value:this.leafy.depthTexture}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D a, b; uniform highp sampler2D az, bz; varying vec2 v; float hill(float r){ float t = clamp((r-3.7)/10.4,0.,1.); return .80-.64*(t*.6+t*t*(3.-2.*t)*.4); }
      void main(){ vec2 p = (v-.5)*${(2*Ni).toFixed(1)}; float own = ${js}.-${Qs}.*texture2D(az,v).r, y = min(own, hill(length(p))+.13)+.008, over = ${js}.-${Qs}.*texture2D(bz,v).r; float open = 0.; vec3 got = vec3(0.);
        for (int i = 0; i < 14; i++) { float w = (float(i)+.5)*.448799, d = .05, sa = 0., sb = 0.; vec2 dir = vec2(cos(w),sin(w));
          for (int j = 0; j < 10; j++) { vec2 q = v+dir*d*${(1/(2*Ni)).toFixed(8)}; float ha = max(0.,${js}.-${Qs}.*texture2D(az,q).r-y), hb = max(0.,${js}.-${Qs}.*texture2D(bz,q).r-y), na = ha*ha/(ha*ha+d*d), nb = hb*hb/(hb*hb+d*d);
            if (na > sa) { vec3 c = min(texture2D(a,q).rgb,vec3(4.)); got += mix(c, vec3(dot(c,vec3(.3,.6,.1)))*vec3(.74,.7,.64), smoothstep(.03,.1,ha))*(na-sa); sa = na; } if (nb > sb) { got += min(texture2D(b,q).rgb,vec3(4.))*(nb-sb)*.35*(1.-sa); sb = nb; } d *= 1.5; }
          open += 1.-mix(sa,max(sa,sb),.45); }
        gl_FragColor = vec4(got/14., open/14.*(over > y+.1 && own < y+.02 ? .72 : 1.)); }`}))}point(t){let e=this.isle.m.u;e.uTop.value=t?this.leafy.texture:this.none.uTop,e.uTopZ.value=t?this.leafy.depthTexture:this.none.uTopZ,e.uAmb.value=t?this.front.texture:this.none.uAmb}draw(t){let{isle:e}=this,n=e.r,s=n.shadowMap.needsUpdate,r=n.getClearColor(new Dt),o=n.getClearAlpha(),a=e.eye;this.point(!1),a.all=!0;for(let l of e.herds)l.cull(a);a.all=!1,this.cam.layers.set(2),t&&this.cam.layers.enable(3),n.shadowMap.needsUpdate=!1,n.setClearColor(0,0),n.setRenderTarget(t?this.leafy:this.bare),n.clear(),n.render(e.scene,this.cam),n.setRenderTarget(null),n.setClearColor(r,o),n.shadowMap.needsUpdate=s,this.point(!0)}step(){if(this.stage<0){if(!this.stale||--this.wait>0)return;this.stale=!1,this.stage=0}let t=this.stage++;if(t===0)this.draw(!1);else if(t===1)this.draw(!0);else{let e=this.isle.r,n=this.back,s=this.B/cf;n.scissorTest=!0,n.scissor.set(0,(t-2)*s,this.B,s),e.setRenderTarget(n),this.quad.render(e),e.setRenderTarget(null),t===cf+1&&([this.front,this.back]=[this.back,this.front],this.stage=-1,this.wait=24,this.point(!0))}}};{let i=Wt,t="vec3 ACESFilmicToneMapping( vec3 color ) {",[e,n]=i.tonemapping_pars_fragment.split(t);i.tonemapping_pars_fragment=`${e}vec3 lively( vec3 c ) { float l = dot( c, vec3( .2126, .7152, .0722 ) ), hi = max( c.r, max( c.g, c.b ) ), s = ( hi - min( c.r, min( c.g, c.b ) ) ) / ( hi + 1e-4 ); return saturate( mix( vec3( l ), c, 1. + .42 * smoothstep( .04, .3, s ) * ( 1. - .55 * s ) ) ); }
${t}${n.replace("return saturate( color );","return lively( saturate( color ) );")}`}var C={GRASS:0,SAND:1,ASPHALT:2,SLABS:3,BRICK:4,STUCCO:5,CONCRETE:6,TILES:7,SLATE:8,WOOD:9,SHEET:10,BARK:11,LITTER:12,RUBBER:13,ROCK:14,PAVING:15,WINDOW:16,LAMP:17,PAINT:18,METAL:19,POOL:20,LOT:22},Yv=[6,1.6,8,9,7,8,5,7,9,8,7,12,10,8,5,8],$v=Math.PI*2,Zv=["day","gold","dusk","night"],ff=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("missing "+i)),n.src=i});async function hf(i,t){let e=await ff(i),n=e.width,s=document.createElement("canvas");s.width=n,s.height=e.height;let r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0);let o=new Bs(new Uint8Array(r.getImageData(0,0,n,e.height).data.buffer),n,n,e.height/n);return o.wrapS=o.wrapT=wi,o.minFilter=Nn,o.magFilter=vn,o.generateMipmaps=!0,o.anisotropy=8,t&&(o.colorSpace=Fe),o.needsUpdate=!0,o}async function Hc(i,t={}){let e=new Ye(await ff(i));return Object.assign(e,{generateMipmaps:!0,minFilter:Nn,anisotropy:8},t),e.needsUpdate=!0,e}async function df(){let[i,t,e,n,...s]=await Promise.all([hf("/m/color.webp",!0),hf("/m/relief.webp"),Hc("/m/leaves.webp",{colorSpace:Fe}),Hc("/m/water.webp",{wrapS:wi,wrapT:wi}),...Zv.map(r=>Hc(`/m/sky-${r}.webp`,{wrapS:wi}))]);return{color:i,relief:t,leaves:e,water:n,skies:s}}var uf=`float hash(vec2 v){ v=fract(v*vec2(123.34,456.21)); v+=dot(v,v+45.32); return fract(v.x*v.y); }
float noise(vec2 v){ vec2 i=floor(v), f=fract(v); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }`,Vc=`uniform sampler2D uSkyA, uSkyB; uniform float uSkyMix, uSunAz, uSkyGain; uniform vec3 uSunDir, uSunCol;
vec3 skyAt(vec3 d, float lod){ vec2 u=vec2(.5+(atan(d.x,-d.z)-uSunAz)/6.2831853, 1.-acos(clamp(d.y,-.085,1.))/3.14159265*1.88235);
  vec3 a=pow(textureLod(uSkyA,u,lod).rgb,vec3(2.2)), b=pow(textureLod(uSkyB,u,lod).rgb,vec3(2.2)); return mix(a,b,uSkyMix)*2.*uSkyGain; }`;function pf(i){let t={uC:{value:i.color},uR:{value:i.relief},uLit:{value:0},uDay:{value:1},uT:{value:0},uWave:{value:i.water},uSkyA:{value:i.skies[0]},uSkyB:{value:i.skies[0]},uSkyMix:{value:0},uSkyGain:{value:1},uSunAz:{value:0},uSunDir:{value:new U(0,1,0)},uSunCol:{value:new Dt},uDeep:{value:new Dt},uShallow:{value:new Dt},uHaze:{value:.0022},uRays:{value:1}};for(let[m,p]of Object.entries(kc()))t[m]={value:p};let e=1024,n=new Float32Array(e);for(let m=0;m<e;m++)n[m]=Te(m/e*$v);t.uCoast={value:new Ci(n,e,1,Nr,_n)},t.uCoast.value.needsUpdate=!0;let s="uniform sampler2D uCoast; float shore(float a){ float k=fract(a/6.2831853)*1024.; int i=int(k); return mix(texelFetch(uCoast,ivec2(i&1023,0),0).r, texelFetch(uCoast,ivec2((i+1)&1023,0),0).r, fract(k)); }",r=(m,...p)=>p.forEach(M=>{m.uniforms[M]=t[M]}),o=`uniform highp sampler2DArray uC, uR; uniform float uLit, uDay, uT; ${uf}
vec3 mGlow; float mRough, mMetal; vec3 mBump;`,a=["uTop","uTopZ","uAmb","uRays"],l=(m,p)=>`{ vec4 am = textureLod(uAmb, fromTop(${m}), 0.); float k = ${p}, ao = mix(1., am.a, k); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(1., ao, .22); reflectedLight.indirectDiffuse += am.rgb*diffuseColor.rgb*k*1.5; }`,c=m=>m.replace("#include <roughnessmap_fragment>","float roughnessFactor = mRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mMetal;").replace("#include <normal_fragment_maps>","normal = normalize(normal * mBump.z + vT * mBump.x + vB * mBump.y);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += mGlow;"),h=new ni({vertexColors:!0});h.onBeforeCompile=m=>{r(m,"uC","uR","uLit","uDay","uT","uWave",...a),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
      attribute float aWall, aMat; attribute vec4 aWin; varying vec3 vT, vB; varying vec2 vUv2; varying vec4 vWin; flat varying float vM, vRnd, vSub; varying vec3 vWorld, vWn;
      const float TILE[16] = float[16](${Yv.map(p=>p.toFixed(2)).join()});`).replace("#include <color_vertex>",`vColor = color;
      #ifdef USE_INSTANCING_COLOR
      vColor *= mix(vec3(1.), instanceColor, aWall);
      #endif`).replace("#include <project_vertex>",`#include <project_vertex>
      { float m = aMat; bool own = m >= 32.; if (own) m -= 32.; vM = floor(m + .001); vRnd = fract(m + .001); vSub = floor(aWall + .5); vWin = aWin; int l = vM == 22. ? int(vSub) : int(min(vM, 15.));
        vec3 n = normal, t = abs(n.y) > .97 ? vec3(1.,0.,0.) : normalize(vec3(n.z, 0., -n.x)), b = cross(n, t); vec3 q = transformed;
        vUv2 = (own ? aWin.xy : vec2(dot(q,t), dot(q,b))) * TILE[l];
        mat3 im = mat3(modelMatrix);
        #ifdef USE_INSTANCING
        im = mat3(instanceMatrix); vRnd = fract(vRnd + dot(instanceMatrix[3].xz, vec2(3.17, 7.31))); vWorld = (modelMatrix * instanceMatrix * vec4(q, 1.)).xyz;
        #else
        vWorld = (modelMatrix * vec4(q, 1.)).xyz;
        #endif
        vWn = im * n; vT = normalize(mat3(viewMatrix) * (im * t)); vB = normalize(mat3(viewMatrix) * (im * b)); }`),m.fragmentShader=c(m.fragmentShader.replace("#include <common>",`#include <common>
${o}
${ra}
uniform sampler2D uWave; varying vec3 vT, vB, vWorld, vWn; varying vec2 vUv2; varying vec4 vWin; flat varying float vM, vRnd, vSub;`).replace("#include <color_fragment>",`mGlow = vec3(0.); mMetal = 0.; mBump = vec3(0.,0.,1.); mRough = .6; vec3 tint = vColor; vec3 col = tint;
      if (vM < 15.5 || vM == 22.) {
        float l = vM == 22. ? vSub : vM; vec4 c = texture(uC, vec3(vUv2, l)); vec3 r = texture(uR, vec3(vUv2, l)).rgb;
        if (l < .5) { float n = noise(vWorld.xz*3.1), n2 = noise(vWorld.xz*.7+9.); c.rgb = mix(c.rgb, texture(uC, vec3(vUv2*.23, l)).rgb, .45) * (.78+.3*n+.22*n2); c.rgb = mix(c.rgb, c.rgb*vec3(1.35,1.12,.62), .35*smoothstep(.45,.9,n2)); }
        else if (vM != 22.) c.rgb *= .88 + .2*noise(vWorld.xy*9.+vWorld.z*7.);                      // weathering
        if (l == 0.) c.rgb *= vec3(.94,1.14,.72); else if (l == 7.) c.rgb *= vec3(1.16,.94,.8); else if (l == 8.) c.rgb *= vec3(.82,.98,1.24); else if (l == 4.) c.rgb *= vec3(1.1,.98,.92); col = c.rgb * tint; mRough = r.b; mBump = vec3(r.rg*2.-1., 1.); mBump.xy *= l == 5. ? .6 : 1.; mMetal = l == 10. ? .35 : 0.;
        if (vM == 22.) { vec2 e = min(vWin.xy, 1.-vWin.xy)*vWin.zw; float k = min(e.x,e.y), w = fwidth(k); float edge = 1.-smoothstep(.014-w,.014+w,k); vec3 kc = texture(uC, vec3(vUv2*.8, 6.)).rgb; col = mix(col, kc*.8, edge); mRough = mix(mRough,.85,edge); }
      } else if (vM == 16.) {                                                                       // a window with a room behind it
        vec2 p = vWin.xy, sz = vWin.zw, e = min(p, 1.-p)*sz; float k = min(e.x,e.y), w = fwidth(k), fr = .0055;
        float bar = sz.x > .062 ? abs(p.x-.5)*sz.x : 1.; if (sz.y > .13) bar = min(bar, abs(p.y-.68)*sz.y); float frame = max(1.-smoothstep(fr-w,fr+w,k), 1.-smoothstep(.002-w*.5,.002+w,bar));
        vec3 v = normalize(vViewPosition), d = vec3(-dot(v,vT), -dot(v,vB), max(.05,dot(v,normalize(vNormal)))), o = vec3((p-.5)*sz, 0.), h = vec3(max(.075,sz.x*.55), max(.07,sz.y*.55), .15);
        vec3 t3 = vec3((sign(d.x)*h.x-o.x)/(abs(d.x)<1e-4?1e-4:d.x), (sign(d.y)*h.y-o.y)/(abs(d.y)<1e-4?1e-4:d.y), h.z/d.z); float t = min(t3.x,min(t3.y,t3.z)); vec3 q = o+d*t;
        float r1 = fract(vRnd*17.3), r2 = fract(vRnd*31.7), r3 = fract(vRnd*57.1); vec3 wall = mix(vec3(.82,.72,.58), mix(vec3(.62,.72,.74), vec3(.86,.6,.5), r2), r1*.7);
        vec3 room = t == t3.y ? (d.y > 0. ? vec3(.9) : vec3(.42,.3,.2)) : wall*(t == t3.z ? 1. : .72); room *= 1.-.45*q.z/h.z;
        if (t == t3.z) { float s = step(abs(q.x+h.x*(r3-.5)), h.x*.38)*step(q.y,-h.y*.15); room = mix(room, vec3(.24,.18,.15)+r2*.2, s); }
        float cur = r3 < .55 ? smoothstep(.27,.3,abs(p.x-.5)) : r3 > .85 ? step(1.-r1*.7,p.y) : 0.; vec3 cloth = mix(vec3(.85,.8,.7), wall, .4)*(.8+.2*sin(p.x*sz.x*900.)); room = mix(room, cloth, cur*.92);
        float on = step(fract(vRnd*7.77), uLit*.66); vec3 lamp = mix(vec3(1.,.6,.27), vec3(1.,.78,.52), r1);
        float shade = smoothstep(0.,.018,(1.-p.y)*sz.y)*.6+.4; room = max(room,0.); mGlow = (room*.13*uDay*shade + room*lamp*on*(1.5+.9*r2)*(.55+.45*smoothstep(-h.y,h.y,q.y)))*(1.-frame);
        col = mix(vec3(.3,.36,.4), tint, frame); mRough = mix(.05,.5,frame); mMetal = mix(.55,0.,frame); mBump.xy = (vec2(noise(vWorld.xy*14.+vWorld.z*14.), noise(vWorld.zy*14.+3.))-.5)*.035*(1.-frame);
      } else if (vM == 17.) { col = tint*.6; mGlow = tint*(uLit*6.+.02); mRough = .3; }
      else if (vM == 19.) { mMetal = .75; mRough = .34; }
      else if (vM == 20.) { vec2 w = texture(uWave, vWorld.xz*1.3+uT*.012).xy+texture(uWave, vWorld.zx*2.1-uT*.016).xy-1.; col = tint*.35; mRough = .06; mMetal = .1; mBump.xy = w*.14; }
      else mRough = .5;
      diffuseColor.rgb = col;`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
      if (uRays > .5 && (vM == 16. || vM == 20.) && distance(cameraPosition, vWorld) < 9.) { vec3 wn = inverseTransformDirection(normal, viewMatrix), d = reflect(normalize(vWorld-cameraPosition), wn); vec4 hit = follow(vWorld+wn*.012, d); radiance = mix(radiance, hit.rgb*(vM == 16. ? .8 : 1.), hit.a*.9); }`).replace("#include <aomap_fragment>",l("vWorld.xz+normalize(vWn).xz*.07","exp(-max(0., vWorld.y-hillAt(length(vWorld.xz))-.05)*4.5)")))};let f=new ni({vertexColors:!0,map:i.leaves,alphaTest:.42,side:Ke,roughness:.72});f.onBeforeCompile=m=>{r(m,"uT","uLit","uSunDir","uSunCol"),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying vec3 vWn;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      { vec3 c = vec3(0.);
        #ifdef USE_INSTANCING
        c = instanceMatrix[3].xyz;
        #endif
        float k = position.y*position.y*.5; transformed.x += k*.045*sin(uT*1.4+c.x*2.+position.z*5.)+.0025*sin(uT*4.3+position.x*40.+c.z*9.); transformed.z += k*.03*sin(uT*1.1+c.z*2.+position.x*5.); }`).replace("#include <project_vertex>",`#include <project_vertex>
      vWn = normal;
      #ifdef USE_INSTANCING
      vWn = mat3(instanceMatrix)*normal;
      #endif`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit; uniform vec3 uSunDir, uSunCol; varying vec3 vWn;`).replace("#include <map_fragment>","vec4 lt = texture2D(map, vMapUv); vec2 tx = vMapUv*1024.; float lod = max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))))); lt.a *= 1.+min(lod,5.)*.24; diffuseColor *= vec4(lt.rgb*1.35, lt.a);").replace("#include <normal_fragment_begin>","vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += diffuseColor.rgb*uSunCol*(.05+.2*max(0.,dot(normalize(vWn),-uSunDir)))*(1.-uLit*.8);")};let u=new ni;u.onBeforeCompile=m=>{r(m,"uC","uR","uLit","uDay","uT","uCoast",...a),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP, vT, vB;`).replace("#include <project_vertex>",`#include <project_vertex>
vP = transformed; vT = mat3(viewMatrix)*vec3(1.,0.,0.); vB = mat3(viewMatrix)*vec3(0.,0.,-1.);`),m.fragmentShader=c(m.fragmentShader.replace("#include <common>",`#include <common>
${o}
${s}
${ra}
varying vec3 vP, vT, vB;
      float line(float d, float w){ float f = fwidth(d); return 1.-smoothstep(w-f,w+f,abs(d)); }
      void lay(float l, vec2 uv, float k, inout vec3 c, inout vec3 r){ if (k > .002) { c = mix(c, texture(uC, vec3(uv,l)).rgb, k); r = mix(r, texture(uR, vec3(uv,l)).rgb, k); } }`).replace("#include <color_fragment>",`mGlow = vec3(0.); mMetal = 0.; vec2 p = vP.xz; float r = length(p), a = atan(p.x,-p.y), sh = shore(a), d = r-sh; vec2 q = vec2(p.x,-p.y);
      float aw = mod(a+${(Zt/2).toFixed(6)}, ${Zt.toFixed(6)})-${(Zt/2).toFixed(6)}, lat = r*sin(aw), along = r*cos(aw), aa = fwidth(r)+fwidth(lat)*.5;
      float ring = min(min(abs(r-${Ne[0]}),abs(r-${Ne[1]})),abs(r-${Ne[2]}))-${Js}, av = max(abs(lat)-${Js}, max(${Ne[0]}-r, d+.3)), road = min(ring,av);
      float path = abs(d+.33)-.075, n1 = noise(p*2.3), n2 = noise(p*.55+4.), n3 = noise(p*13.);
      vec3 c = mix(texture(uC, vec3(q*6.,0.)).rgb, texture(uC, vec3(q*1.37,0.)).rgb, .45)*(.76+.3*n1+.26*n2), rl = texture(uR, vec3(q*6.,0.)).rgb; c = mix(c, c*vec3(1.4,1.14,.6), .4*smoothstep(.45,.9,n2))*vec3(.94,1.14,.72);
      lay(1., q*1.6, smoothstep(-.03,.05,d+(n3-.5)*.16+(n1-.5)*.12+.02), c, rl);
      float paved = 1.-smoothstep(-aa,aa,min(road-${(af-Js).toFixed(2)}, path)); if (d > -.2) paved *= smoothstep(-.18,-.22,d); lay(3., vec2(a*r,r)*9., paved, c, rl);
      lay(15., q*7., 1.-smoothstep(3.55-aa,3.55+aa,r), c, rl); float sq = min(abs(r-1.9),abs(r-3.2)); c *= 1.-.32*(1.-smoothstep(.02,.02+aa,sq))*step(r,3.5);
      float curb = (1.-smoothstep(.011,.011+aa,abs(road-.008))); c = mix(c, vec3(.55), curb*.6*step(d,-.2));
      float asp = 1.-smoothstep(-aa,aa,road); lay(2., q*5., asp, c, rl); c *= mix(vec3(1.), vec3(1.5,1.43,1.34)*(.86+.3*noise(p*5.)*noise(p*1.7)), asp);
      float mk = 0.; if (asp > .01) { float arc = a*r; bool onAv = av < ring; float inX = smoothstep(.0,.02,max(av,ring)); float wear = .55+.45*n3;
        if (onAv) { mk = line(lat,.0035)*step(fract(along*2.6),.5)*inX; mk = max(mk, line(abs(lat)-${(Js-.014).toFixed(3)},.002)*inX); float cw = step(.03,ring)*step(ring,.085)*step(abs(lat),.125); mk = max(mk, cw*step(fract(lat*22.),.5)); }
        else { float rc = r-(r<6.?${Ne[0]}:r<10.?${Ne[1]}:${Ne[2]}); mk = line(rc,.0035)*step(fract(arc*2.6),.5)*inX; mk = max(mk, line(abs(rc)-${(Js-.014).toFixed(3)},.002)*inX); } c = mix(c, vec3(.8,.79,.74), mk*wear*asp); }
      float wet = smoothstep(.05,-.005,vP.y+(.012*sin(uT*.7+n1*5.))); c *= mix(1.,.52,wet*step(-.1,d)); rl.b = mix(rl.b,.18,wet*step(-.1,d)); c = mix(c, c*vec3(.55,.9,.85), smoothstep(.0,-.25,vP.y));
      float k = floor((along-4.45)/${Li}+.5), side = mod(k,2.) < .5 ? .19 : -.19; vec2 lp = vec2(along-4.45-k*${Li}, lat-side); float pool = exp(-dot(lp,lp)*22.)*step(3.9,along)*step(d,-.4);
      float rr = r<6.?${Ne[0]}:r<10.?${Ne[1]}:${Ne[2]}, cnt = floor(6.2831853*rr/${Li}+.5), ka = 6.2831853/cnt, da = (mod(a+ka*.5,ka)-ka*.5)*rr; pool = max(pool, exp(-(da*da+(r-rr+.19)*(r-rr+.19))*22.)); pool = max(pool,.5*exp(-pow(r-2.6,2.)*2.));
      mGlow = c*vec3(1.,.6,.28)*pool*uLit*1.5; diffuseColor.rgb = c; mRough = clamp(rl.b,.12,1.); mBump = vec3((rl.rg*2.-1.)*(1.-mk), 1.);`).replace("#include <aomap_fragment>",l("vP.xz","smoothstep(-.1,.03,vP.y)")))};let d=new Se({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 w; void main(){ w = position; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 w; uniform sampler2D uWave; uniform float uT, uLit, uHaze; uniform vec3 uDeep, uShallow; ${uf}
${s}
${Vc}
${ra}
      void main(){
        vec2 p = w.xz; float r = length(p), d = r-shore(atan(p.x,-p.y))-.95, dist = length(cameraPosition-w); vec3 V = (cameraPosition-w)/dist;
        vec3 a = texture2D(uWave,p*.06+uT*vec2(.0021,.0013)).xyz-.5, b = texture2D(uWave,p.yx*.21-uT*vec2(.0052,.0031)).xyz-.5, c = texture2D(uWave,p*.83+uT*vec2(.011,-.014)).xyz-.5;
        float calm = smoothstep(-.2,5.,d)*.7+.3; vec2 s = (a.xy*.75+b.xy*.6+c.xy*.45*smoothstep(60.,6.,dist))*calm; vec3 N = normalize(vec3(-s.x*.34,1.,s.y*.34));
        float f = .02+.98*pow(1.-max(dot(N,V),0.),5.); f = min(f,.85); vec3 R = reflect(-V,N); R.y = abs(R.y)+.015; vec3 sky = skyAt(normalize(R),2.5);
        if (uRays > .5 && d < 8.) { vec3 T = reflect(-V,normalize(vec3(-s.x*.09,1.,s.y*.09))); T.y = max(T.y,.03); vec4 hit = follow(vec3(p.x,.012,p.y),T); sky = mix(sky,hit.rgb,hit.a); f = mix(f,min(.8,f*1.5+.16),hit.a); }
        float deep = 1.-exp(-max(d,0.)*.42); float patchy = noise(p*.33)*.5+noise(p*.9+7.)*.5; vec3 body = mix(uShallow,uDeep,clamp(deep+(patchy-.5)*.28*deep*(1.-deep)*4.,0.,1.));
        float sunUp = clamp(dot(N,uSunDir),0.,1.); body *= .55+.6*sunUp; body += uShallow*.12*max(0.,a.z+b.z)*(1.-deep*.6);
        vec3 H = normalize(V+uSunDir); float spec = pow(max(dot(N,H),0.),mix(260.,900.,smoothstep(80.,8.,dist))); vec3 col = mix(body,sky,f)+uSunCol*spec*(.5+3.*f);
        float lap = d+.1*sin(uT*.55+noise(p*.6)*6.)+(b.z+c.z)*.22, chop = smoothstep(.36,.5,a.z*.7+b.z*.7)*smoothstep(3.,9.,d)*smoothstep(90.,30.,dist), tx = d < 3.4 || chop > 0. ? noise(p*7.+a.xy*9.)*.6+noise(p*19.-uT*.15)*.4 : 0., foam = smoothstep(.17,-.02,lap)*smoothstep(-.6,-.02,lap)*(.35+.9*tx);
        if (d < 3.4) for (int i = 0; i < 2; i++) { float ph = fract(uT*.045+float(i)*.5), at = mix(2.3,.12,ph), br = noise(p*.7+float(i)*31.); foam += smoothstep(.13,.0,abs(d-at-(br-.5)*.9))*smoothstep(.35,.75,br)*smoothstep(.3,.62,tx)*sin(ph*3.14159)*.75; }
        foam += chop*smoothstep(.45,.8,tx)*.35;
        col = mix(col, vec3(.92,.96,.97)*(uSunCol*.22+skyAt(vec3(0.,1.,0.),6.)*.75+.02), clamp(foam,0.,.95));
        float h = 1.-exp(-pow(dist*uHaze,2.)); vec3 hz = skyAt(normalize(vec3(-V.x,.012,-V.z)),3.); col = mix(col,hz,h);
        gl_FragColor = vec4(col, clamp(mix(smoothstep(-.12,1.1,d)*.62+.3,1.,smoothstep(.7,2.6,d))+foam,0.,1.)*smoothstep(-.32,-.06,lap));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),g=new Se({uniforms:t,side:ze,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 q = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = q.xyww; }",fragmentShader:`varying vec3 d; ${Vc}
void main(){ vec3 n = normalize(d); vec3 c = skyAt(vec3(n.x,max(n.y,.004),n.z),0.); float s = max(dot(n,uSunDir),0.); c += uSunCol*(pow(s,2600.)*4.+pow(s,60.)*.05); gl_FragColor = vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),x=new Se({uniforms:t,side:ze,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; ${Vc}
void main(){ vec3 n = normalize(d); vec3 c = skyAt(vec3(n.x,abs(n.y)*.98+.02,n.z),1.); c = mix(c, c*vec3(.34,.36,.28), smoothstep(.02,-.08,n.y)); gl_FragColor = vec4(c,1.); }`});return{u:t,solid:h,leaf:f,land:u,sea:d,dome:g,around:x}}var gf=["Build","Study","Earn","Move","People","Rest"],Gc=[["#e8eaea","#cfd6da","#d9d2c6","#b9c4cc"],["#fff4ea","#ffe6d6","#fff0e4","#f2dccd"],["#f3ead6","#efdcb4","#e6e2d8","#f0d9c0"],["#2f7f9e","#2c6fae","#3c8f86","#b5563f"],["#f4ede0","#f0d2b4","#e9c3a4","#dfe3da","#f3e2b8","#e8b9a2","#cfdbe0"],["#ffffff","#f3efe6","#ffffff","#eeeeee"]],xf=[C.CONCRETE,C.PAVING,C.SLABS,C.GRASS,C.GRASS,C.GRASS],mf="#e9e6de",ge="#2b2f33",Oe="#d8cdb8",ce="#efe9dc",tr="#8d969c",pn="#23272b",Ae="#7f9450",Jv="#ffffff",Re="#6d8244",Or="#eab02a",si=new Dt,He=U,la=1,vf=i=>{la=i},Mn=class{constructor(t=1){this.body=[],this.cards={p:[],n:[],c:[],u:[],at:[]},this.rand=Ui(t)}put(t,e,n="#ffffff",s=0,r=0,o=0,a={}){t.index&&(t=t.toNonIndexed()),(a.sx||a.sy||a.sz)&&t.scale(a.sx||1,a.sy||1,a.sz||1),a.rx&&t.rotateX(a.rx),a.rz&&t.rotateZ(a.rz),a.ry&&t.rotateY(a.ry),t.translate(s,r,o);let l=t.attributes.position.count,c=t.attributes.position,h=t.attributes.uv,f=new Float32Array(l*3),u=new Float32Array(l),d=new Float32Array(l*4),g=new Float32Array(l).fill(a.wall?1:0);a.smooth||t.computeVertexNormals(),si.set(n);let[x,m]=a.smooth||a.size||[1,1];for(let p=0;p<l;p++){let M=a.flat||e===C.WINDOW||e===C.LAMP?1:.7+.3*Math.min(1,Math.max(0,c.getY(p))/.07);f[p*3]=si.r*M,f[p*3+1]=si.g*M,f[p*3+2]=si.b*M,u[p]=e+(a.smooth?32:0)+(e===C.WINDOW?a.rnd:0),h&&(d[p*4]=h.getX(p)*(a.smooth?x:1),d[p*4+1]=h.getY(p)*(a.smooth?m:1),d[p*4+2]=x,d[p*4+3]=m)}return t.deleteAttribute("uv"),t.setAttribute("color",new we(f,3)),t.setAttribute("aMat",new we(u,1)),t.setAttribute("aWin",new we(d,4)),t.setAttribute("aWall",new we(g,1)),this.body.push(t),this}box(t,e,n,s,r,o,a,l,c){return this.put(new ke(t,e,n),a,l,s,r+e/2,o,c)}cyl(t,e,n,s,r,o,a,l={}){let c=l.top??t,h=l.seg||10;return this.put(new nn(c,t,e,h,1,!!l.open),o,a,n,s+e/2,r,l.round===!1||h<9?l:{...l,smooth:[6.283*t,e]})}ball(t,e,n,s,r,o,a={}){return this.put(new Ue(t,a.seg||12,a.seg2||8),r,o,e,n,s,{smooth:[6.283*t,3.14*t],...a})}rock(t,e,n,s,r="#ffffff"){let o=new Xo(t,1),a=o.attributes.position,l=this.rand()*9;for(let c=0;c<a.count;c++){let h=new He().fromBufferAttribute(a,c),f=1+.24*Math.sin(h.x/t*3.1+l)*Math.cos(h.z/t*2.7+l*2)+.12*Math.sin(h.y/t*5+l);a.setXYZ(c,h.x*f,h.y*f*.72,h.z*f)}return this.put(o,C.ROCK,r,e,n,s)}tube(t,e,n,s,r,o={}){let a=new He(...t),l=new He(...e),c=l.clone().sub(a),h=c.length(),f=new nn(o.top??n,n,h,o.seg||6,1);f.applyQuaternion(new $e().setFromUnitVectors(new He(0,1,0),c.normalize()));let u=a.add(l).multiplyScalar(.5);return this.put(f,s,r,u.x,u.y,u.z,{...o,smooth:[6.283*n,h]})}tri(t,e,n,s,r,o,a,l,c={}){let h=new qs(new ei([new nt(-t/2,0),new nt(t/2,0),new nt(c.peak??0,e)]),{depth:n,bevelEnabled:!1});return h.translate(0,0,-n/2),this.put(h,a,l,s,r,o,c)}roof(t,e,n,s,r,o,a,l,c,h,f={}){let u=f.over??.025,d=Math.hypot(t/2,e),g=Math.atan2(e,t/2),x=d+u,m=.014,p=f.ry||0;this.tri(t,e,n-.004,s,r,o,c,h,{wall:f.wall,ry:p});for(let M of[-1,1]){let y=(x-d)/2,v=new ke(x,m,n+u*2);v.rotateZ(-M*g),v.translate(M*(t/4+y*Math.cos(g)),e/2-y*Math.sin(g)+m*.5,0),p&&v.rotateY(p),this.put(v,a,l,s,r,o,{flat:!0})}return this}hip(t,e,n,s,r,o,a,l){let c=new nn(.02,Math.SQRT1_2,e,4,1);return c.rotateY(Math.PI/4),c.scale(t,1,n),this.put(c,a,l,s,r+e/2,o),this.box(t*1,.012,n*1,s,r-.012,o,C.PAINT,ce)}pane(t,e,n,s,r,o=0,a=mf){return this.put(new ti(t,e),C.WINDOW,a,n,s+e/2,r,{ry:o,size:[t,e],rnd:this.rand()*.98})}windows(t,e,n,s,r,o,a,l={}){let c=l.w||.055,h=l.h||.085,f=l.sill!==!1;for(let u=0;u<4;u++){if(l.sides&&!l.sides.includes(u))continue;let d=u%2?a:o,g=u%2?e:t,x=(u%2?t:e)/2,m=u*Math.PI/2,p=Math.sin(m),M=Math.cos(m);for(let y=0;y<d;y++)r.forEach((v,L)=>{let T=((y+.5)/d-.5)*g;if(l.skip&&u===0&&L===0&&l.skip.includes(y))return;let A=(R,N)=>[n+M*T+p*(x+R),v+N,s-p*T+M*(x+R)],[w,b,_]=A(.002,0);if(this.pane(c,h,w,b,_,m,l.tint),f){let[R,N,D]=A(.004,-.008);this.box(c+.016,.008,.014,R,N,D,C.CONCRETE,l.trim||ce,{ry:m})}if(l.lintel){let[R,N,D]=A(.003,h);this.box(c+.02,.014,.008,R,N,D,C.CONCRETE,l.trim||ce,{ry:m})}if(l.shutter)for(let R of[-1,1]){let N=T+R*(c/2+.013);this.box(.02,h,.006,n+M*N+p*(x+.002),v,s-p*N+M*(x+.002),C.WOOD,l.shutter,{ry:m})}})}return this}door(t,e,n=.045,s=.105,r="#7d5a3c",o=0,a=0){let l=Math.sin(o),c=Math.cos(o);return this.box(n+.014,s+.008,.01,t,a,e,C.CONCRETE,ce,{ry:o}),this.box(n,s,.01,t+l*.003,a,e+c*.003,C.WOOD,r,{ry:o})}card(t,e,n,s,r,o,a,l,c,h=0){let{p:f,n:u,c:d,u:g}=this.cards;this.cards.at.push(f.length/3,h?24:6);let x=c%2*.5,m=c<2?.5:0;si.set(l.c||l);let p=l.s??1,M=h?4:1,y=(v,L)=>{let T=new He(v*s/2,L*r,h?-h*L*L*r:0);return T.applyQuaternion(o),[t+T.x,e+T.y,n+T.z]};for(let v=0;v<M;v++){let L=v/M,T=(v+1)/M;for(let[A,w]of[[-1,L],[1,L],[1,T],[-1,L],[1,T],[-1,T]])f.push(...y(A,w)),u.push(a.x,a.y,a.z),d.push(si.r*p,si.g*p,si.b*p),g.push(x+(A*.485+.5)*.5,m+(w*.97+.015)*.5)}}crown(t,e,n,s,r,o,a,l=0,c=.95){let h=new $e,f=new fn,u=this.rand;o=Math.max(4,Math.round(o*la)),c/=Math.sqrt(la);for(let d=0;d<o;d++){let g=1-2*(d+.5)/o,x=d*2.39996+u(),m=Math.sqrt(1-g*g),p=.5+.5*Math.sqrt(u()),M=new He(m*Math.cos(x),g,m*Math.sin(x)),y=s*c*(.9+u()*.4);f.set(u()*6.28,u()*6.28,u()*6.28),h.setFromEuler(f);let v=new He(0,y/2,0).applyQuaternion(h);this.card(t+M.x*s*p-v.x,e+M.y*r*p-v.y,n+M.z*s*p-v.z,y,y,h,new He(M.x,M.y*.8+.45,M.z).normalize(),{c:a[Math.floor(u()*a.length)],s:(.5+.5*p)*(.74+.28*(g*.5+.5))*(.93+u()*.14)},l)}return this}tree(t,e,n=.45,s=[Ae,Re],r={}){let o=n*(r.wide||.3),a=r.y||0,l=(this.rand()-.5)*.06;this.tube([t,a-.02,e],[t+l,a+n*.5,e],n*.032,C.BARK,"#ffffff",{top:n*.018,seg:6});for(let c=0;c<3;c++){let h=c*2.1+this.rand(),f=.62+this.rand()*.16;this.tube([t+l*.7,a+n*.34,e],[t+l+Math.cos(h)*o*.55,a+n*f,e+Math.sin(h)*o*.55],n*.013,C.BARK,"#ffffff",{top:n*.005,seg:5}),this.crown(t+l+Math.cos(h)*o*.42,a+n*(.6+.08*c),e+Math.sin(h)*o*.42,o*.72,n*.23,Math.round((r.n||17)*1.5),s)}return this.crown(t+l,a+n*.78,e,o*.72,n*.24,Math.round((r.n||17)*1.5),s)}pine(t,e,n=.6,s,r=0){this.tube([t,-.02,e],[t,n*.95,e],n*.022,C.BARK,"#ffffff",{top:n*.004,seg:6});let o=new $e,a=new $e,l=this.rand;si.set("#ffffff");let c=la<1?9:14;for(let h=0;h<c;h++){let f=h/(c-1),u=n*(.12+f*.8),d=n*(.25-.19*f)*(.88+l()*.24),g=Math.round(8-f*3);for(let x=0;x<g;x++){let m=x/g*6.283+h*.7+l()*.3;o.setFromAxisAngle(new He(0,1,0),m),a.setFromAxisAngle(new He(1,0,0),1.75-f*.75+l()*.15),o.multiply(a),this.card(t,u,e,d*.92,d,o,new He(Math.sin(m)*.7,.7,Math.cos(m)*.7).normalize(),{c:r&&l()<r?"#f3f7fa":s[x%s.length],s:.62+.38*f+l()*.14},1)}}return this}palm(t,e,n=.4,s=0){let r=this.rand,o=r()*6.28,a=n*.16,l=t,c=e;for(let u=0;u<5;u++){let d=(u+1)/5,g=t+Math.cos(o)*a*d*d,x=e+Math.sin(o)*a*d*d;this.tube([l,s+n*u/5-(u?0:.03),c],[g,s+n*d,x],n*.026*(1-d*.3),C.BARK,"#d8c8b0",{seg:6}),l=g,c=x}let h=new $e,f=new $e;for(let u=0;u<17;u++){let d=u*2.4,g=u<6?.35:u<12?.85:1.35;h.setFromAxisAngle(new He(0,1,0),d),f.setFromAxisAngle(new He(1,0,0),g),h.multiply(f),this.card(l,s+n,c,n*.27,n*.62,h,new He(Math.sin(d)*.4,.85,Math.cos(d)*.4).normalize(),{c:u>14?"#b5a25a":u%2?"#7f9c45":"#92ad4e",s:.8+r()*.3},2,-.42)}return this}tuft(t,e,n=.05,s=Ae,r=0){let o=new $e,a=this.rand()*3;for(let l=0;l<2;l++)o.setFromAxisAngle(new He(0,1,0),a+l*1.57),this.card(t,r,e,n*1.1,n,o,new He(0,1,0),{c:s,s:.8+this.rand()*.3},3);return this}bush(t,e,n=.05,s=[Re,Ae],r=0){return this.crown(t,r+n*.75,e,n,n*.85,14,s,0,1.05)}hedge(t,e,n,s,r=.045){let o=Math.hypot(n-t,s-e),a=Math.max(2,Math.round(o/.05));this.box(o,r*.85,.026,(t+n)/2,0,(e+s)/2,C.GRASS,"#7d8f55",{ry:-Math.atan2(s-e,n-t)});for(let l=0;l<=a;l++)this.crown(t+(n-t)*l/a,r*.62,e+(s-e)*l/a,.03,r*.5,5,[Re,"#6d8a42"],0,1.2);return this}flowers(t,e,n,s,r,o){for(let a=0;a<r;a++){let l=t+(this.rand()-.5)*n,c=e+(this.rand()-.5)*s,h=.018+this.rand()*.016;a%3===0&&this.tuft(l,c,h*1.5,Re),this.put(new Lr(.0065,0),C.PAINT,o[a%o.length],l,h,c,{flat:!0})}return this}bench(t,e,n=0,s=0){let r=Math.sin(n),o=Math.cos(n);this.box(.085,.004,.022,t,s+.022,e,C.WOOD,"#e0b98a",{ry:n}),this.box(.085,.02,.004,t-r*.012,s+.03,e-o*.012,C.WOOD,"#e0b98a",{ry:n});for(let a of[-.034,.034])this.box(.004,.024,.022,t+o*a,s,e-r*a,C.METAL,pn,{ry:n});return this}lamp(t,e,n=.24,s=0,r=0){let o=Math.sin(r),a=Math.cos(r);return this.tube([t,s-.01,e],[t,s+n,e],.0031,C.METAL,pn,{top:.0019,seg:6}),this.tube([t,s+n,e],[t+o*.04,s+n+.012,e+a*.04],.0017,C.METAL,pn,{seg:5}),this.box(.0085,.0034,.024,t+o*.05,s+n+.0095,e+a*.05,C.METAL,pn,{ry:r}),this.box(.007,.0018,.019,t+o*.05,s+n+.0082,e+a*.05,C.LAMP,"#ffcf8a",{ry:r})}umbrella(t,e,n,s,r=.06){this.tube([t,e,n],[t,e+.125,n],.0022,C.METAL,mf,{seg:5}),this.put(new Qi(r,.028,8,1,!0),C.PAINT,s,t,e+.12,n),this.cyl(.019,.003,t,e+.036,n,C.WOOD,"#e8d4b8",{seg:9}),this.tube([t,e,n],[t,e+.036,n],.003,C.METAL,tr,{seg:5});for(let o=0;o<3;o++){let a=o*2.1;this.box(.016,.022,.016,t+.035*Math.cos(a),e,n+.035*Math.sin(a),C.WOOD,"#c9a27a",{ry:a})}return this}rail(t,e,n,s,r,o=.05,a=pn){let l=Math.hypot(n-t,s-e),c=Math.max(2,Math.round(l/.035)),h=-Math.atan2(s-e,n-t);this.box(l,.004,.006,(t+n)/2,r+o,(e+s)/2,C.METAL,a,{ry:h});for(let f=0;f<=c;f++)this.box(.0025,o,.0025,t+(n-t)*f/c,r,e+(s-e)*f/c,C.METAL,a);return this}done(){let{p:t,n:e,c:n,u:s}=this.cards,r=this,o=(a,l,c,h)=>{if(!a.length)return null;let f=new se;return f.setAttribute("position",new Ot(a,3)),f.setAttribute("normal",new Ot(l,3)),f.setAttribute("color",new Ot(c,3)),f.setAttribute("uv",new Ot(h,2)),f};return{body:this.body.length?Fc(this.body):null,leaf:o(t,e,n,s),get lite(){return[[.007,2,1.34],[.02,4,1.65]].map(([a,l,c])=>{let h=r.body.filter(f=>r.thick(f)>=a);return{body:h.length?Fc(h):null,leaf:o(...r.thinned(l,c))}})}}}thick(t){return t.userData.thick??=this.width(t)}width(t){let e=t.attributes.aMat.array[0]%32;if(e>=17&&e<18)return 9;t.computeBoundingBox();let n=t.boundingBox.getSize(new He);return[n.x,n.y,n.z].sort((s,r)=>s-r)[1]}thinned(t,e){let{p:n,n:s,c:r,u:o,at:a}=this.cards,l=[],c=[],h=[],f=[];for(let u=0;u<a.length;u+=2){let d=a[u],g=a[u+1]===24,x=!g&&o[d*2]>=.5&&o[d*2+1]>=.5;if(!g&&u/2%(x?t/2:t))continue;let m=g?t<3?[...Array(24).keys()]:[0,1,8,0,8,11,12,13,20,12,20,23]:[0,1,2,3,4,5],p=g||x&&t<3?1:x?1.3:e,M=0,y=0,v=0;for(let L of[0,1,2,5])M+=n[(d+L)*3]/4,y+=n[(d+L)*3+1]/4,v+=n[(d+L)*3+2]/4;for(let L of m){let T=(d+L)*3;l.push(M+(n[T]-M)*p,y+(n[T+1]-y)*p,v+(n[T+2]-v)*p),c.push(s[T],s[T+1],s[T+2]),h.push(r[T],r[T+1],r[T+2]),f.push(o[(d+L)*2],o[(d+L)*2+1])}}return[l,c,h,f]}},oa=(i,t,e,n,s,r,o)=>{let a=Math.round(t/.035);for(let l=0;l<a;l++)i.box(t/a,.003,r,e-t/2+(l+.5)*t/a,n,s,C.PAINT,l%2?"#f4f0e6":o,{rx:.42}),i.box(t/a,.014,.002,e-t/2+(l+.5)*t/a,n-r*.2-.013,s+r*.455,C.PAINT,l%2?"#f4f0e6":o)},Fr=(i,t,e,n)=>{i.tube([t,0,e],[t,n,e],.007,C.METAL,tr,{top:.004,seg:6}),i.box(.07,.035,.01,t,n,e,C.METAL,tr);for(let s=0;s<6;s++)i.box(.015,.011,.004,t-.022+s%3*.022,n+.005+(s>2?.014:0),e+(e>0?-.006:.006),C.LAMP,"#eaf2ff")},Oi=(i,t,e,n,s=1)=>{i.box(.07*s,.045*s,.05*s,t,e,n,C.METAL,"#c4c9cc"),i.cyl(.018*s,.006,t,e+.045*s,n,C.METAL,ge,{seg:10})},sn=(i,t,e,n,s,r=.0075)=>i.box(t,.0012,e,n,r,s,C.PAINT,"#f2f2ee",{flat:!0}),aa=(i,t,e,n,s=.0088)=>i.put(new es(t-.0035,t,28),C.PAINT,"#f2f2ee",e,s,n,{rx:-Math.PI/2,flat:!0}),Kv=[[i=>{i.box(.6,.012,.62,0,0,0,C.CONCRETE,"#c9c6bf").box(.56,.2,.44,0,.01,-.08,C.BRICK,"#ffffff",{wall:!0}).box(.575,.014,.455,0,.2,-.08,C.CONCRETE,Oe),i.roof(.56,.13,.44,0,.212,-.08,C.SHEET,"#7f98a8",C.BRICK,"#ffffff",{over:.035,wall:!0}),i.box(.2,.145,.008,-.12,.012,.143,C.SHEET,"#5f7d92").box(.215,.012,.02,-.12,.157,.146,C.METAL,ge).box(.012,.15,.014,-.226,.01,.146,C.METAL,ge).box(.012,.15,.014,-.014,.01,.146,C.METAL,ge),i.door(.07,.144,.05,.11,"#46616f",0,.01).pane(.1,.075,.185,.075,.1425,0,ge).windows(.56,.44,0,-.08,[.085],0,3,{w:.08,h:.075,tint:ge,lintel:!0});for(let t=0;t<4;t++)i.box(.2,.011,.05,.2,.012+t*.013,.28,C.WOOD,t%2?"#ffffff":"#e2c8a4",{ry:.06*t});i.cyl(.02,.06,-.2,.012,.3,C.METAL,"#3c6fa8",{seg:10}).cyl(.02,.06,-.15,.012,.33,C.METAL,"#c86a35",{seg:10}).cyl(.028,.1,.17,.3,-.16,C.METAL,tr,{seg:10}).cyl(.036,.012,.17,.4,-.16,C.METAL,tr,{seg:10}).lamp(.3,.32,.2),i.tuft(-.38,.4,.05).tuft(.4,.1,.05).bush(.39,-.36,.05)},i=>{i.box(.8,.012,.8,0,0,0,C.CONCRETE,"#cbc8c1").box(.66,.66,.5,0,.01,-.08,C.BRICK,"#e6d2c6",{wall:!0}),i.windows(.66,.5,0,-.08,[.05,.21,.37,.53],5,4,{w:.098,h:.105,tint:ge,lintel:!0,skip:[2],trim:"#c9bda8"});for(let t of[.185,.345,.505])i.box(.67,.01,.51,0,t,-.08,C.CONCRETE,"#c9bda8");i.box(.69,.03,.53,0,.67,-.08,C.CONCRETE,"#c9bda8").box(.63,.004,.47,0,.698,-.08,C.ASPHALT,"#b8b8b8");for(let t=0;t<3;t++){let e=-.18+t*.18;i.tri(.16,.085,.34,e,.7,-.1,C.CONCRETE,"#d8d8d4",{peak:-.075});let n=new ti(.34,.16);n.rotateX(-Math.PI/2+.5),n.rotateY(Math.PI/2),i.put(n,C.WINDOW,ge,e+.008,.745,-.1,{size:[.34,.16],rnd:i.rand()*.98})}Oi(i,.26,.7,.08),Oi(i,.26,.7,0,.8),i.box(.17,.008,.11,0,.165,.22,C.METAL,ge);for(let t of[-.075,.075])i.box(.006,.155,.006,t,.01,.268,C.METAL,ge);i.pane(.11,.13,0,.012,.1735,0,ge),i.cyl(.055,.1,-.24,.78,.06,C.WOOD,"#c9a27a",{seg:12}).cyl(.062,.035,-.24,.88,.06,C.SHEET,"#8b8f92",{seg:12,top:.006});for(let[t,e]of[[-.28,.02],[-.2,.02],[-.28,.1],[-.2,.1]])i.box(.006,.085,.006,t,.7,e,C.METAL,pn);i.bench(-.24,.3,0,.012).bench(.24,.3,0,.012).tree(-.38,.38,.3,[Ae,Re],{n:12}).tree(.38,.38,.32,[Ae,Re],{n:12}).lamp(.12,.36,.2)},i=>{i.box(.86,.012,.9,0,0,0,C.SLABS,"#d8d4cc").box(.74,.02,.72,0,.012,-.02,C.CONCRETE,"#d0ccc4");for(let o=0;o<4;o++){let a=o*Math.PI/2,l=Math.sin(a),c=Math.cos(a);for(let h=0;h<4;h++){let f=-.225+h*.15;i.pane(.146,.2,c*f+l*.31,.032,-.02-l*f+c*.31,a,pn)}}for(let o of[-.33,.33])for(let a of[-.35,.31])i.box(.028,.21,.028,o,.03,a,C.CONCRETE,"#e2ded6");i.box(.74,.035,.74,0,.235,-.02,C.CONCRETE,"#e6e2da");let t=10,e=.148,n=.27,s=.56;for(let o=0;o<t;o++){let a=n+o*e;i.box(s+.012,.016,s+.012,0,a,-.02,C.CONCRETE,"#ffffff",{wall:!0});for(let l=0;l<4;l++){let c=l*Math.PI/2,h=Math.sin(c),f=Math.cos(c);for(let u=0;u<5;u++){let d=(u-2)*s/5;i.pane(s/5-.004,e-.017,f*d+h*(s/2-.008),a+.016,-.02-h*d+f*(s/2-.008),c,"#59636b")}}}let r=n+t*e;for(let o of[-1,1])for(let a of[-1,1])i.box(.022,t*e,.022,o*(s/2-.004),n,-.02+a*(s/2-.004),C.CONCRETE,"#ffffff",{wall:!0});i.box(s-.02,t*e,s-.02,0,n,-.02,C.PAINT,"#20282d").box(s+.02,.05,s+.02,0,r,-.02,C.CONCRETE,"#ffffff",{wall:!0}).box(s-.03,.004,s-.03,0,r+.049,-.02,C.ASPHALT,"#c0c0c0").box(.26,.11,.22,-.04,r+.05,-.06,C.SHEET,"#aeb8be"),Oi(i,.17,r+.05,.12),Oi(i,.17,r+.05,.02),Oi(i,-.16,r+.05,.14,.8),i.tube([.05,r+.16,-.06],[.05,r+.42,-.06],.006,C.METAL,"#d8d8d8",{top:.002}).ball(.009,.05,r+.425,-.06,C.LAMP,"#ff5a3c",{seg:8,seg2:6}),i.box(.2,.008,.1,0,.17,.4,C.METAL,ge);for(let o of[-.36,-.18,.18,.36])i.tree(o,.42,.26,[Ae,Re],{n:10});i.hedge(-.4,-.42,.4,-.42)}],[i=>{i.box(.52,.03,.46,0,0,-.06,C.CONCRETE,Oe).box(.48,.24,.42,0,.03,-.06,C.BRICK,"#ffffff",{wall:!0}).windows(.48,.42,0,-.06,[.08],4,3,{w:.055,h:.13,skip:[1,2],lintel:!0}),i.box(.51,.018,.45,0,.262,-.06,C.CONCRETE,ce).hip(.55,.17,.49,0,.28,-.06,C.SLATE,"#ffffff"),i.box(.24,.012,.14,0,0,.27,C.CONCRETE,Oe).box(.24,.022,.1,0,0,.24,C.CONCRETE,Oe).box(.24,.032,.08,0,0,.21,C.CONCRETE,Oe);for(let t of[-.095,-.035,.035,.095])i.cyl(.011,.19,t,.03,.225,C.STUCCO,ce,{seg:10,top:.009}).box(.028,.01,.028,t,.22,.225,C.CONCRETE,ce);i.box(.24,.022,.1,0,.23,.2,C.CONCRETE,ce).tri(.25,.06,.1,0,.252,.2,C.CONCRETE,ce).door(0,.152,.06,.14,"#5d3d28",0,.03).ball(.009,0,.2,.2,C.LAMP,"#ffd9a0",{seg:8,seg2:6}),i.cyl(.02,.08,-.13,.37,-.1,C.BRICK,"#ffffff",{seg:4}).tree(-.36,.3,.4).tree(.37,.32,.36).hedge(-.4,-.4,.4,-.4).bench(.26,.28,-.5).lamp(-.2,.38,.2),i.flowers(-.2,.22,.12,.08,14,["#c9485b","#f2efe6"])},i=>{i.box(.86,.016,.84,0,0,0,C.CONCRETE,Oe).box(.8,.016,.76,0,.016,0,C.CONCRETE,Oe).box(.75,.016,.7,0,.032,0,C.CONCRETE,Oe).box(.62,.4,.46,0,.048,-.09,C.BRICK,"#f4e2d6",{wall:!0}).windows(.62,.46,0,-.09,[.09,.29],5,4,{w:.06,h:.135,sides:[1,2,3],lintel:!0});for(let t=0;t<6;t++){let e=-.275+t*.11;i.cyl(.024,.012,e,.048,.26,C.CONCRETE,ce,{seg:12}).cyl(.019,.36,e,.06,.26,C.STUCCO,ce,{seg:14,top:.0155}).box(.046,.014,.046,e,.42,.26,C.CONCRETE,ce),t<5&&t!==2&&i.pane(.062,.24,e+.055,.1,.1435)}i.door(0,.145,.075,.2,"#4d3424",0,.048).pane(.075,.06,0,.275,.1455),i.box(.67,.045,.68,0,.434,0,C.CONCRETE,ce).box(.7,.012,.71,0,.479,0,C.CONCRETE,ce).roof(.68,.16,.68,0,.49,0,C.SLATE,"#ffffff",C.CONCRETE,ce,{over:.02}),i.cyl(.045,.006,0,.545,.343,C.CONCRETE,Oe,{seg:16,rx:Math.PI/2}),i.lamp(-.36,.4,.2).lamp(.36,.4,.2);for(let t of[-.4,.4])i.bush(t,.2,.045).bush(t,.05,.04).bush(t,-.12,.045)},i=>{i.box(.88,.014,.98,0,0,0,C.PAVING,"#e8e2d6");for(let t of[-1,1]){i.box(.28,.42,.56,t*.28,.012,-.12,C.BRICK,"#ffffff",{wall:!0}).windows(.28,.56,t*.28,-.12,[.06,.24],2,5,{w:.055,h:.11,lintel:!0}).box(.295,.016,.575,t*.28,.2,-.12,C.CONCRETE,ce).box(.3,.018,.58,t*.28,.425,-.12,C.CONCRETE,ce).roof(.28,.17,.56,t*.28,.44,-.12,C.SLATE,"#ffffff",C.BRICK,"#f2e2d8",{wall:!0});for(let e of[-.26,.02])i.box(.05,.07,.05,t*.28+t*.09,.5,e,C.BRICK,"#f2e2d8").roof(.06,.035,.06,t*.28+t*.09,.57,e,C.SLATE,"#ffffff",C.BRICK,"#ffffff",{over:.006,ry:Math.PI/2})}i.box(.3,.34,.3,0,.012,-.18,C.BRICK,"#ffffff",{wall:!0}).box(.31,.014,.31,0,.35,-.18,C.CONCRETE,ce).box(.21,.98,.21,0,.012,.02,C.BRICK,"#ffffff",{wall:!0});for(let t of[.36,.72])i.box(.225,.014,.225,0,t,.02,C.CONCRETE,ce);i.windows(.21,.21,0,.02,[.42,.57],1,1,{w:.05,h:.11,lintel:!0});for(let t=0;t<4;t++){let e=t*Math.PI/2,n=Math.sin(e),s=Math.cos(e),r=.107;i.put(new Xs(.062,24),C.PAINT,"#f5f0e2",n*r,.84,.02+s*r,{ry:e,flat:!0}).put(new dn(.063,.006,6,24),C.CONCRETE,ce,n*r,.84,.02+s*r,{ry:e});for(let[o,a]of[[.045,.4],[.03,-1.1]]){let l=new ke(.005,o,.002);l.translate(0,o/2,.003),l.rotateZ(a),i.put(l,C.PAINT,"#22201e",n*r,.84,.02+s*r,{ry:e,flat:!0})}}i.box(.245,.03,.245,0,.985,.02,C.CONCRETE,ce);for(let t of[-.09,.09])for(let e of[-.07,.11])i.box(.026,.11,.026,t,1.015,e,C.CONCRETE,ce);i.box(.25,.02,.25,0,1.125,.02,C.CONCRETE,ce).ball(.03,0,1.07,.02,C.METAL,"#b98a3c",{seg:10}).hip(.25,.36,.25,0,1.15,.02,C.SLATE,"#dfe8e4").tube([0,1.5,.02],[0,1.6,.02],.004,C.METAL,"#c9a24a"),i.door(0,.128,.07,.16,"#4d3424",0,.012).box(.42,.006,.26,-0,.013,.35,C.GRASS,Jv).box(.05,.008,.3,0,.013,.34,C.PAVING,"#ffffff").tree(-.34,.36,.4).tree(.34,.36,.42).bench(-.13,.4,1.57,.014).bench(.13,.4,-1.57,.014).lamp(.06,.46,.2)}],[i=>{let t=(e,n,s,r,o=0)=>{i.box(s,.045,.1,e,.008,n,C.WOOD,"#e6c9a2",{ry:o});for(let l of[-s/2,s/2])for(let c of[-.06,.08])i.box(.007,c>0?.12:.155,.007,e+l,.008,n+c,C.WOOD,"#c9a27a");oa(i,s+.03,e,.142,n+.012,.19,r);let a=["#c4452f","#d98a2b","#7f9f3a","#e8c23a","#8a3f5c","#b7c95a"];for(let l=0;l<6;l++){let c=e-s/2+(l+.5)*s/6;i.box(s/6-.006,.014,.08,c,.053,n+.008,C.WOOD,"#f0d8b4",{rx:.16});for(let h=0;h<9;h++)i.put(new Lr(.0085,0),C.PAINT,a[(l+(e>0?2:0))%6],c+(h%3-1)*.013,.071-(h/3|0)*.004,n-.012+(h/3|0)*.02,{flat:!0})}};t(-.2,-.18,.3,Or),t(.2,-.18,.3,"#d9d3c2"),t(-.2,.16,.3,"#c96a3c"),t(.2,.16,.3,Or);for(let[e,n]of[[-.38,.3],[.37,.02],[.02,-.32]])i.box(.05,.035,.04,e,.008,n,C.WOOD,"#e6c9a2").box(.045,.03,.04,e,.043,n+.004,C.WOOD,"#d6b488",{ry:.2});i.tree(0,0,.38,[Ae,Re],{n:14}).lamp(-.02,.36,.2).bench(0,.24,0);for(let e=0;e<9;e++)i.ball(.0065,-.36+e*.09,.19-.03*Math.sin(e/8*3.14),0,C.LAMP,"#ffd08a",{seg:6,seg2:4})},i=>{let t=["#ffffff","#f3e3c8","#e4d9cc"];[-.27,0,.27].forEach((e,n)=>{let s=[.36,.42,.34][n];i.box(.268,s,.46,e,.008,-.12,C.STUCCO,t[n],{wall:!0}).box(.274,.022,.475,e,s,-.12,C.CONCRETE,ce),i.pane(.15,.11,e-.035,.026,.1125,0,ge).pane(.05,.125,e+.085,.01,.1125,0,ge).box(.25,.03,.012,e,.148,.116,C.WOOD,["#3f5a4b","#7a3a2c","#2f4a63"][n]),oa(i,.25,e,.137,.165,.12,[Or,"#b5452f","#3f6f63"][n]),i.windows(.268,.46,e,-.12,[.215],3,0,{w:.05,h:.095,sides:[0,2],lintel:!0})}),i.windows(.81,.46,0,-.12,[.06,.2],0,3,{w:.05,h:.08,sides:[1,3]}),Oi(i,-.27,.385,-.18),Oi(i,.02,.445,-.2),Oi(i,.28,.365,-.1,.8),i.umbrella(-.27,.008,.33,"#f1ead8").umbrella(0,.008,.36,Or).umbrella(.27,.008,.33,"#f1ead8").lamp(-.13,.42,.2).lamp(.14,.42,.2)},i=>{i.box(.8,.24,.84,0,.008,-.04,C.BRICK,"#f0ddce",{wall:!0}).box(.815,.018,.855,0,.245,-.04,C.CONCRETE,ce).windows(.8,.84,0,-.04,[.07],0,7,{w:.08,h:.13,tint:ge,lintel:!0});let t=new nn(.4,.4,.86,26,1,!0,-Math.PI/2,Math.PI);t.rotateX(-Math.PI/2),t.scale(1,.82,1),i.put(t,C.SHEET,"#c4ccd0",0,.26,-.04);let e=new ke(.12,.05,.8);i.put(e,C.METAL,"#dfe3e4",0,.6,-.04);for(let n of[-1,1])for(let s=0;s<6;s++)i.pane(.12,.04,n*.061,.578,-.375+s*.134,n*Math.PI/2,ge);for(let n of[1,-1]){let s=-.04+n*.422;for(let o=0;o<6;o++){let a=-.325+o*.13,l=Math.sqrt(Math.max(0,.37**2-a*a))*.82;i.pane(.126,l,a,.265,s,n>0?0:Math.PI,pn)}let r=new dn(.4,.012,6,26,Math.PI);r.scale(1,.82,1),i.put(r,C.METAL,"#e4e6e4",0,.262,s+n*.006);for(let o of[-.24,0,.24])i.pane(.15,.17,o,.012,s+n*.0015,n>0?0:Math.PI,ge)}for(let n of[-.24,0,.24])oa(i,.17,n,.2,.425,.1,Or);i.lamp(-.36,.47,.2).lamp(.36,.47,.2);for(let n of[-.12,.12])i.box(.05,.035,.04,n,.008,.46,C.WOOD,"#e6c9a2")}],[i=>{i.box(.78,.006,.96,0,0,0,C.RUBBER,"#4d7a52").box(.6,.007,.84,0,0,0,C.RUBBER,"#ffffff",{wall:!0}),sn(i,.56,.005,0,.4),sn(i,.56,.005,0,-.4),sn(i,.005,.8,.28,0),sn(i,.005,.8,-.28,0),sn(i,.56,.005,0,0),aa(i,.07,0,0);for(let t of[-1,1])sn(i,.2,.005,0,t*.22),sn(i,.005,.18,.1,t*.31),sn(i,.005,.18,-.1,t*.31),aa(i,.07,0,t*.22),i.tube([0,0,t*.45],[0,.15,t*.45],.006,C.METAL,ge).tube([0,.15,t*.45],[0,.165,t*.39],.005,C.METAL,ge).box(.09,.055,.003,0,.145,t*.388,C.PAINT,"#f4f4f2").put(new dn(.0125,.0016,6,16),C.METAL,"#d2562c",0,.155,t*.372,{rx:Math.PI/2});for(let t of[-.4,.4]){for(let e=0;e<7;e++)i.tube([t,0,-.48+e*.16],[t,.17,-.48+e*.16],.0028,C.METAL,"#4d5a52",{seg:5});for(let e of[.01,.09,.168])i.box(.0025,.0025,.96,t,e,0,C.METAL,"#4d5a52")}i.bench(-.36,.2,1.57).bench(-.36,-.2,1.57),Fr(i,.37,-.46,.36),Fr(i,-.37,.46,.36),i.ball(.006,.12,.013,.1,C.PAINT,"#c8642a",{seg:8})},i=>{for(let t=0;t<8;t++)i.box(.62,.006,.115,.09,0,-.4025+t*.115,C.GRASS,t%2?"#ffffff":"#d3e2b8");for(let t of[-.43,0,.43])sn(i,.56,.005,.09,t);for(let t of[-.19,.37])sn(i,.005,.865,t,0);aa(i,.075,.09,0);for(let t of[-1,1]){sn(i,.28,.004,.09,t*.31);for(let e of[-.05,.23])sn(i,.004,.12,e,t*.37);for(let e of[.03,.15])i.tube([e,0,t*.43],[e,.05,t*.43],.0028,C.METAL,"#ffffff");i.tube([.03,.05,t*.43],[.15,.05,t*.43],.0028,C.METAL,"#ffffff")}for(let t=0;t<6;t++)i.box(.036,.02+t*.02,.7,-.255-t*.036,0,0,C.CONCRETE,"#d6d2c8").box(.018,.012,.68,-.255-t*.036,.02+t*.02,0,C.PAINT,"#ffffff",{wall:!0});i.box(.17,.006,.74,-.37,.28,0,C.SHEET,"#dfe4e6",{rz:-.1});for(let t of[-.33,0,.33])i.tube([-.44,0,t],[-.44,.275,t],.005,C.METAL,tr);Fr(i,.43,-.46,.42),Fr(i,.43,.46,.42)},i=>{let t=[[.285,.02]];for(let n=0;n<9;n++){let s=.29+n*.021,r=.025+n*.021;t.push([s,r],[s+.02,r],[s+.0205,r+.02])}t.push([.49,.22],[.49,0]),i.put(new ji(t.map(n=>new nt(...n)),44),C.CONCRETE,"#d9d5cc",0,0,0,{sx:.88,sz:1.02});for(let n=0;n<9;n++){let s=.302+n*.021,r=new nn(s+.004,s+.004,.009,44,1,!0);i.put(r,C.PAINT,"#ffffff",0,.031+n*.021,0,{sx:.88,sz:1.02,wall:!0});let o=new es(s-.008,s+.004,44);i.put(o,C.PAINT,"#ffffff",0,.0357+n*.021,0,{rx:-Math.PI/2,sx:.88,sy:1.02,wall:!0,flat:!0})}for(let n=0;n<26;n++){let s=n/26*6.283,r=Math.sin(s),o=Math.cos(s);i.box(.014,.31,.03,r*.445,0,o*.515,C.CONCRETE,"#ebe7de",{ry:s}),i.tube([r*.435,.31,o*.505],[r*.33,.345,o*.385],.004,C.METAL,"#eceeee",{seg:5}),n%2&&i.pane(.07,.09,r*.4335,.06,o*.5025,s,ge)}let e=new ji([[.36,.345],[.5,.305],[.5,.312],[.36,.352]].map(n=>new nt(...n)),44);i.put(e,C.PAINT,"#f1f2f0",0,0,0,{sx:.9,sz:1.03});for(let n=0;n<7;n++)i.box(.36,.012,.068,0,0,-.204+n*.068,C.GRASS,n%2?"#ffffff":"#d3e2b8");i.cyl(.285,.01,0,0,0,C.RUBBER,"#a8553f",{seg:36,sx:.88,sz:1.02}),sn(i,.3,.004,0,0,.0125),aa(i,.05,0,0,.0135);for(let n of[-1,1])sn(i,.3,.004,0,n*.22,.0125);for(let n of[-.36,.36])for(let s of[-.42,.42])Fr(i,n,s,.52)}],[i=>{i.box(.4,.19,.32,-.04,.008,-.1,C.STUCCO,"#ffffff",{wall:!0}).box(.41,.02,.33,-.04,0,-.1,C.ROCK,"#ffffff").roof(.32,.14,.4,-.04,.198,-.1,C.TILES,"#ffffff",C.STUCCO,"#ffffff",{ry:Math.PI/2,over:.035,wall:!0}).windows(.4,.32,-.04,-.1,[.07],4,2,{w:.05,h:.075,skip:[1],shutter:"#7f9a92"}),i.pane(.05,.05,-.2425,.235,-.1,-Math.PI/2).pane(.05,.05,.1625,.235,-.1,Math.PI/2),i.door(-.09,.0605,.046,.11,"#59786f",0,.008).box(.12,.006,.075,-.09,.14,.1,C.TILES,"#ffffff",{rx:.3});for(let t of[-.14,-.04])i.box(.006,.13,.006,t,0,.132,C.WOOD,"#f0e6d4");i.box(.05,.16,.045,.08,.24,-.16,C.BRICK,"#ffffff").box(.06,.01,.055,.08,.4,-.16,C.CONCRETE,Oe),i.box(.045,.006,.36,-.09,0,.27,C.PAVING,"#ffffff").hedge(-.42,.46,-.14,.46).hedge(-.04,.46,.4,.46).hedge(.42,.44,.42,-.42).hedge(-.43,.44,-.43,-.42).tree(.27,.2,.46,[Ae,"#a5b95a",Re]).tree(-.32,.28,.24,["#a7b85a","#d99aa8"],{n:10}).flowers(-.2,.1,.14,.04,16,["#d8566b","#f3e9da","#e7a63a"]).flowers(.06,.1,.16,.04,16,["#8a62b8","#f3e9da"]).bench(.12,.3,-.6)},i=>{[[-.205,.34,.13,"#ffffff",1],[.205,.32,.12,"#f1dcc6",0]].forEach(([t,e,n,s,r])=>{i.box(.4,e,.42,t,.008,-.14,C.STUCCO,s,{wall:!!r}).box(.41,.02,.43,t,0,-.14,C.ROCK,"#ffffff").roof(.42,n,.4,t,e+.008,-.14,C.TILES,"#ffffff",C.STUCCO,s,{ry:Math.PI/2,over:.028,wall:!!r}).windows(.4,.42,t,-.14,[.055,.205],4,2,{w:.052,h:.088,skip:[1,2],shutter:r?"#5d7f8f":"#87694c"}).pane(.1,.11,t+.03,.014,.0725,0,ge),i.door(t-.06,.072,.045,.11,r?"#36586b":"#7c4a30",0,.008),i.box(.045,.12,.04,t+.12,e+.07,-.2,C.BRICK,"#ffffff").box(.055,.008,.05,t+.12,e+.19,-.2,C.CONCRETE,Oe),oa(i,.36,t,.14,.115,.1,r?"#3f6f7f":"#b5553a")}),i.box(.86,.007,.38,0,0,.28,C.PAVING,"#ffffff").umbrella(-.28,.007,.28,"#f1ead8").umbrella(-.08,.007,.36,"#c9654a").umbrella(.14,.007,.28,"#f1ead8").umbrella(.32,.007,.36,"#c9654a").tree(-.4,.42,.3,[Ae,Re],{n:11}).lamp(.03,.43,.2);for(let t=0;t<10;t++)i.ball(.0055,-.36+t*.08,.19-.022*Math.sin(t/9*3.14),.24,C.LAMP,"#ffd08a",{seg:6,seg2:4});for(let t of[-.38,0,.39])i.bush(t,.1,.028)},i=>{i.box(.74,.152*4+.02,.5,0,.008,-.12,C.STUCCO,"#ffffff",{wall:!0}).box(.76,.025,.52,0,0,-.12,C.ROCK,"#ffffff").windows(.74,.5,0,-.12,[.05,.05+.152,.05+2*.152,.05+3*.152],6,3,{w:.055,h:.092,skip:[2,3]});for(let n=1;n<4;n++)for(let s of[-.247,.247]){let r=.008+n*.152;i.box(.24,.012,.085,s,r,.17,C.CONCRETE,ce),i.rail(s-.118,.21,s+.118,.21,r+.012,.048),i.rail(s-.118,.13,s-.118,.21,r+.012,.048),i.rail(s+.118,.13,s+.118,.21,r+.012,.048),(n+(s>0))%2&&i.bush(s+.08,.19,.018,[Re,"#c96a7a"],r+.012)}let e=.008+.152*4+.02;i.box(.77,.02,.53,0,e,-.12,C.CONCRETE,ce).box(.46,.152,.34,-.11,e+.02,-.17,C.STUCCO,"#ffffff",{wall:!0}).windows(.46,.34,-.11,-.17,[e+.05],4,3,{w:.06,h:.095}).roof(.34,.1,.46,-.11,e+.02+.152,-.17,C.TILES,"#ffffff",C.STUCCO,"#ffffff",{ry:Math.PI/2,over:.03,wall:!0}),i.umbrella(.24,e+.02,-.05,"#f1ead8").umbrella(.27,e+.02,-.25,"#c9654a").rail(-.37,.13,.37,.13,e+.02,.045).rail(.37,.13,.37,-.37,e+.02,.045).bush(.33,.08,.03,[Re,Ae],e+.02).bush(.17,.09,.026,[Re,Ae],e+.02),i.pane(.12,.125,0,.012,.1325,0,ge).box(.2,.008,.09,0,.15,.17,C.METAL,ge).box(.1,.007,.3,0,0,.32,C.PAVING,"#ffffff").hedge(-.4,.44,-.08,.44).hedge(.08,.44,.4,.44).tree(-.27,.33,.32,[Ae,Re],{n:12}).tree(.28,.33,.34,[Ae,Re],{n:12}).lamp(.07,.4,.2).bench(-.08,.3,1.57)}],[i=>{i.box(.05,.006,.96,0,0,0,C.PAVING,"#ffffff").box(.8,.006,.05,0,0,0,C.PAVING,"#ffffff").cyl(.1,.008,0,0,0,C.PAVING,"#ffffff",{seg:20}).cyl(.05,.03,0,.006,0,C.CONCRETE,Oe,{seg:16}).cyl(.044,.003,0,.034,0,C.POOL,"#4f7f86",{seg:16}).cyl(.006,.05,0,.034,0,C.CONCRETE,Oe,{seg:9}).ball(.014,0,.09,0,C.CONCRETE,Oe),[[-.21,-.24,["#8a62b8","#b58ad6","#f3e9da"]],[.21,-.24,["#e7a63a","#f3e9da","#d8566b"]],[-.21,.24,["#d8566b","#f0b7c2","#f3e9da"]],[.21,.24,["#8a62b8","#e8e2f2","#6f7fc4"]]].forEach(([t,e,n])=>{i.box(.28,.009,.3,t,0,e,C.LITTER,"#8a7a68").flowers(t,e,.24,.26,54,n),i.hedge(t-.14,e-.155,t+.14,e-.155,.03).hedge(t-.14,e+.155,t+.14,e+.155,.03)}),i.tree(-.36,-.44,.46,["#a5b95a",Ae]).tree(.37,.43,.42,[Ae,Re]).bench(.12,.1,-2.3).bench(-.12,-.1,.8).lamp(.09,-.1,.2)},i=>{let t=new ei;for(let e=0;e<=28;e++){let n=e/28*6.283,s=.32+.045*Math.sin(n*2+1)+.03*Math.sin(n*3);t[e?"lineTo":"moveTo"](Math.cos(n)*s,Math.sin(n)*s*1.15)}i.put(new qo(t),C.POOL,"#48737a",0,.007,.02,{rx:-Math.PI/2,flat:!0});for(let e=0;e<34;e++){let n=e/34*6.283,s=.335+.045*Math.sin(n*2+1)+.03*Math.sin(n*3);i.rock(.017+i.rand()*.017,Math.cos(n)*s,.004,.02-Math.sin(n)*s*1.15,e%3?"#ffffff":"#d8d2c4"),e%3===0&&e<24&&i.tuft(Math.cos(n)*s*1.03,.02-Math.sin(n)*s*1.17,.07+i.rand()*.05,e%2?"#a9b45c":Re)}for(let[e,n]of[[-.1,.1],[-.05,.15],[.08,-.12],[.13,-.06],[-.14,.05]])i.cyl(.019,.0015,e,.0085,n,C.PAINT,"#5d8a47",{seg:10});i.ball(.007,-.1,.014,.1,C.PAINT,"#f4cfd8",{seg:6,seg2:4}).tree(-.36,-.38,.5,["#b4bf5a","#98ac4e",Ae],{wide:.36,n:22}).tree(.36,-.4,.36).box(.1,.008,.26,.26,.016,.3,C.WOOD,"#ffffff");for(let e of[.2,.4])for(let n of[.215,.305])i.cyl(.005,.05,n,-.01,e,C.WOOD,"#c9a27a",{seg:6});i.bench(-.3,.43,2.6).lamp(.4,.42,.2)},i=>{i.cyl(.45,.007,0,0,0,C.POOL,"#456e76",{seg:40,sx:.96,sz:1.08});for(let t=0;t<46;t++){let e=t/46*6.283;i.rock(.016+i.rand()*.016,Math.cos(e)*.435,.004,Math.sin(e)*.49,t%3?"#ffffff":"#d8d2c4"),t%5===0&&i.tuft(Math.cos(e)*.42,Math.sin(e)*.47,.08+i.rand()*.04,"#a9b45c")}i.cyl(.17,.035,-.04,0,-.1,C.CONCRETE,Oe,{seg:8}).cyl(.16,.006,-.04,.035,-.1,C.WOOD,"#ffffff",{seg:8});for(let t=0;t<8;t++){let e=t/8*6.283+.39,n=-.04+.14*Math.sin(e),s=-.1+.14*Math.cos(e),r=e+.785;i.box(.009,.15,.009,n,.04,s,C.WOOD,"#f0e2cc",{ry:e}),t!==0&&i.rail(n,s,-.04+.14*Math.sin(r),-.1+.14*Math.cos(r),.04,.04,"#e9e0cf")}i.cyl(.19,.012,-.04,.19,-.1,C.WOOD,"#e8d6ba",{seg:8}).cyl(.2,.12,-.04,.2,-.1,C.SLATE,"#ffffff",{seg:8,top:.012}).ball(.012,-.04,.33,-.1,C.METAL,"#b98a3c").ball(.011,-.04,.165,-.1,C.LAMP,"#ffd9a0",{seg:8,seg2:6});for(let t=0;t<12;t++){let e=(t+.5)/12;i.box(.075,.007,.034,.02+e*.06,.025+.045*Math.sin(e*Math.PI),.08+e*.39,C.WOOD,"#ffffff",{rx:-.36*Math.cos(e*Math.PI)})}for(let t of[-.036,.036])for(let e=0;e<6;e++){let n=e/6,s=(e+1)/6,r=l=>[.02+l*.06+t,.03+.045*Math.sin(l*Math.PI),.08+l*.39],o=r(n),a=r(s);o[1]+=.042,a[1]+=.042,i.tube(o,a,.003,C.WOOD,"#f0e2cc",{seg:5}).box(.004,.045,.004,o[0],o[1]-.045,o[2],C.WOOD,"#f0e2cc")}for(let[t,e]of[[.24,-.12],[.28,-.06],[.2,.02],[-.28,.16],[-.22,.2]])i.cyl(.02,.0015,t,.0075,e,C.PAINT,"#5d8a47",{seg:10});i.tree(-.38,.42,.4,["#d58aa0","#e3a6b4","#c97a92"]).tree(.4,-.42,.48,[Ae,Re]).tree(-.4,-.42,.42,["#a5b95a",Ae]).bush(.4,.42,.05)}]],_f=(i,t)=>{let e=new Mn(i*7+t+3);return Kv[i][t-1](e),e.done()},yf=[["pine",["#7d9a86","#6c8a78"],C.GRASS,"#e9eef2",.5],["pine",["#6f9078","#5f8068"],C.GRASS,"#cfd9d0",.22],["round",["#eab6c4","#dd9db0","#f3d2da"],C.GRASS,"#f0eed8"],["round",["#f1ccd5","#a9bb62","#e3a9b8"],C.GRASS,"#ffffff"],["round",["#a8bd58","#92ac4e"],C.GRASS,"#ffffff"],["round",["#8ba94c","#7a9a45"],C.GRASS,"#ffffff"],["round",["#7a9a45","#688a3e"],C.GRASS,"#e6eedc"],["round",["#6f9040","#86a04a"],C.GRASS,"#e6eedc"],["round",["#b4ab4a","#98a048","#c9b04a"],C.LITTER,"#c8c79a"],["round",["#d68a32","#c9702c","#e0aa45"],C.LITTER,"#ffffff"],["round",["#b4522c","#c97034","#94402a"],C.LITTER,"#f2d8c4"],["pine",["#7d9a86","#6c8a78"],C.GRASS,"#f2f5f8",.6]],Wc=yf.map(i=>[i[2],i[3]]);function Mf(i){let[t,e,,,n]=yf[i],s=new Mn(i+40);[[-.28,-.34],[.08,-.38],[.33,-.16],[-.06,-.06],[-.33,.14],[.22,.17],[-.1,.38],[.32,.42]].forEach(([o,a],l)=>{o+=(s.rand()-.5)*.1,a+=(s.rand()-.5)*.1;let c=.36+s.rand()*.22;t==="pine"?s.pine(o,a,c*1.35,e,n):s.tree(o,a,c*1.08,e,{wide:.34}),l%2&&s.bush(o+.1,a-.08,.035,[Re,e[0]])});for(let o=0;o<14;o++)s.tuft((s.rand()-.5)*.8,(s.rand()-.5)*1,.035+s.rand()*.03,t==="pine"?"#8f9a72":Ae);return s.done()}function bf(){let i=new Mn(5),t=1.9,e=.16,n="#b8301f";for(let a=0;a<40;a++){let l=a/40*6.283,c=a<22?.84+i.rand()*.12:.62+i.rand()*.14;i.rock(.09+i.rand()*.09,c*Math.sin(l*(a<22?40/22:40/18)),.02+(a<22?0:.06),c*Math.cos(l*(a<22?40/22:40/18)),a%2?"#ffffff":"#ddd6c8")}i.cyl(.72,e,0,0,0,C.ROCK,"#e4ddd0",{seg:28,top:.66,round:!1}).cyl(.44,.03,0,e,0,C.CONCRETE,Oe,{seg:28});let s=a=>.27-.11*a+.03*(1-a)**4,r=5;for(let a=0;a<r;a++){let l=[];for(let c=0;c<=5;c++){let h=(a+c/5)/r;l.push(new nt(s(h),h*t))}i.put(new ji(l,36),C.STUCCO,a%2?n:"#f4f0e8",0,e+.03,0,{smooth:[1.4,t/r]})}let o=e+.03+t;i.cyl(.17,.05,0,o-.02,0,C.CONCRETE,"#f0ece2",{seg:28,top:.245}).cyl(.25,.014,0,o+.03,0,C.CONCRETE,"#f0ece2",{seg:28});for(let a=0;a<28;a++){let l=a/28*6.283,c=(a+1)/28*6.283,h=.238;i.tube([h*Math.sin(l),o+.04,h*Math.cos(l)],[h*Math.sin(l),o+.105,h*Math.cos(l)],.002,C.METAL,pn,{seg:4});for(let f of[.075,.105])i.tube([h*Math.sin(l),o+f,h*Math.cos(l)],[h*Math.sin(c),o+f,h*Math.cos(c)],.0025,C.METAL,pn,{seg:4})}i.cyl(.125,.05,0,o+.04,0,C.PAINT,"#f4f0e8",{seg:24});for(let a=0;a<12;a++){let l=a/12*6.283;i.tube([.12*Math.sin(l),o+.08,.12*Math.cos(l)],[.12*Math.sin(l),o+.29,.12*Math.cos(l)],.003,C.METAL,pn,{seg:4})}for(let a of[.15,.22,.29])i.put(new dn(.12,.003,4,24),C.METAL,pn,0,o+a,0,{rx:Math.PI/2});i.ball(.055,0,o+.18,0,C.LAMP,"#fff0c4",{sy:1.4}).cyl(.145,.02,0,o+.29,0,C.METAL,n,{seg:24}).put(new Ue(.135,24,8,0,6.2832,0,1.5708),C.METAL,n,0,o+.305,0,{smooth:[1,1],sy:.8}).ball(.018,0,o+.425,0,C.METAL,n).tube([0,o+.43,0],[0,o+.56,0],.003,C.METAL,pn);for(let[a,l]of[[.2,0],[.42,1.9],[.62,3.6],[.8,.6]]){let c=s(a)+.004;i.pane(.05,.085,c*Math.sin(l),e+.03+a*t,c*Math.cos(l),l)}i.door(0,.302,.075,.15,"#36586b",0,e+.03).box(.13,.02,.12,0,e+.008,.36,C.CONCRETE,Oe),i.box(.34,.18,.24,.62,.14,.34,C.STUCCO,"#f4f0e8",{ry:.5}).roof(.24,.1,.34,.62,.32,.34,C.TILES,"#ffffff",C.STUCCO,"#f4f0e8",{ry:.5+Math.PI/2});for(let a=0;a<12;a++){let l=(a+.5)*Math.PI/6,c=2.55;i.tree(c*Math.sin(l),c*Math.cos(l),.4+i.rand()*.08,[Ae,Re],{n:14}).put(new dn(.09,.008,6,18),C.CONCRETE,Oe,c*Math.sin(l),.004,c*Math.cos(l),{rx:Math.PI/2});let h=a*Math.PI/6+.13,f=2.62;i.bench(f*Math.sin(h),f*Math.cos(h),h+Math.PI),a%2&&i.lamp(2.3*Math.sin(h),2.3*Math.cos(h),.26,0,h);let u=(a+.5)*Math.PI/6,d=1.55;for(let g=-2;g<=2;g++){let x=u+g*.06;i.box(.1,.02,.12,d*Math.sin(x),0,d*Math.cos(x),C.LITTER,"#8a7a68",{ry:x}),i.flowers(d*Math.sin(x),d*Math.cos(x),.1,.1,9,a%3?["#d8566b","#f3e9da"]:["#8a62b8","#e7a63a"])}}return i.done()}var Ve=U,ca=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),er=Math.PI*2,Sf=i=>Math.atan2(Math.sin(i),Math.cos(i)),rn=(i,t=.6,e=0)=>new ni({color:i,roughness:t,metalness:e}),xe=(i,t,e,n,s,r=n)=>{let o=new Ve(...t),a=new Ve(...e),l=a.clone().sub(o),c=l.length(),h=new Ft(new nn(r,n,c,14,1),s);return h.position.copy(o).add(a).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new Ve(0,1,0),l.normalize()),i.add(h),h},ha=class{constructor(t){this.isle=t,this.g=new Me,this.lean=new Me,this.g.add(this.lean),this.g.scale.setScalar(.05),this.g.visible=!1,t.scene.add(this.g),this.x=0,this.z=-3.87,this.h=Math.PI/2,this.v=0,this.steer=0,this.crank=0,this.y=0,this.pitch=0,this.roll=0,this.in={go:0,turn:0,fast:!1},this.eye=new Ve,this.look=new Ve,this.first=!1;let e=this.lean,n=rn("#c8402c",.28,.25),s=rn("#17191b",.55),r=rn("#c9ced2",.25,.95),o=rn("#141414",.9),a=rn("#5a3a26",.6),l=[0,.29,-.06],c=[0,.8,-.22],h=[0,.84,.33],f=[0,.66,.385],u=[0,.34,-.5];this.bb=l,xe(e,l,c,.017,n),xe(e,c,h,.016,n),xe(e,l,f,.021,n),xe(e,h,f,.023,n);for(let Y of[-1,1])xe(e,[Y*.035,.29,-.08],[Y*.06,.34,-.5],.009,n),xe(e,[Y*.02,.78,-.22],[Y*.06,.34,-.5],.008,n);xe(e,c,[0,.93,-.262],.013,r);let d=new Ft(new Ue(.1,16,10),a);d.scale.set(.75,.32,1.35),d.position.set(0,.955,-.27),e.add(d),this.fork=new Me,this.fork.position.set(0,.84,.33),this.fork.rotation.x=0,e.add(this.fork);let g=this.fork,x=[0,-.5,.19];for(let Y of[-1,1])xe(g,[Y*.045,-.17,.055],[Y*.055,x[1],x[2]],.011,n);xe(g,[-.045,-.17,.055],[.045,-.17,.055],.014,n),xe(g,[0,0,0],[0,.13,-.02],.014,r),xe(g,[0,.13,-.02],[0,.14,.06],.013,s);let m=new Ws([[-.31,.17,-.09],[-.24,.17,-.03],[-.12,.15,.06],[0,.14,.07],[.12,.15,.06],[.24,.17,-.03],[.31,.17,-.09]].map(Y=>new Ve(...Y)));g.add(new Ft(new Dr(m,40,.011,8),r));for(let Y of[-1,1])xe(g,[Y*.315,.17,-.095],[Y*.245,.17,-.035],.017,a);let p=xe(g,[0,.06,.06],[0,.062,.12],.03,s,.038);this.lampM=rn("#fff2cc",.2),this.lampM.emissive=new Dt("#ffe2a0");let M=new Ft(new Xs(.034,18),this.lampM);M.position.set(0,.062,.122),g.add(M);let y=Y=>{let ut=new Me;ut.add(new Ft(new dn(.318,.019,10,48),o)),ut.add(new Ft(new dn(.295,.009,8,48),r));for(let yt=0;yt<20;yt++){let Gt=yt/20*er;xe(ut,[.03*Math.cos(Gt+.7),.03*Math.sin(Gt+.7),yt%2?.025:-.025],[.292*Math.cos(Gt),.292*Math.sin(Gt),0],.0016,r)}xe(ut,[0,0,-.05],[0,0,.05],.02,r);let Et=new Me;return ut.rotation.y=0,Et.rotation.y=Math.PI/2,Et.add(ut),Y.add(Et),[Et,ut]},[v,L]=y(e);v.position.set(...u);let[T,A]=y(g);T.position.set(...x),this.wheels=[L,A];for(let[Y,ut]of[[e,null],[g,null]]){let Et=new Ft(new dn(.355,.024,6,26,2),s);Et.scale.z=1,Et.rotation.y=Math.PI/2;let yt=new Me;yt.add(Et),Y===e?(yt.position.set(...u),Et.rotation.set(0,Math.PI/2,0),yt.rotation.x=-.35):(yt.position.set(...x),yt.rotation.x=-.05),Y.add(yt)}this.cr=new Me,this.cr.position.set(...l),e.add(this.cr);let w=new Ft(new dn(.085,.008,6,28),r);w.rotation.y=Math.PI/2,w.position.x=.05,this.cr.add(w),this.pedals=[];for(let Y of[-1,1]){xe(this.cr,[Y*.055,0,0],[Y*.075,Y*.165,0],.011,r);let ut=new Ft(new ke(.09,.018,.07),s);ut.position.set(Y*.12,Y*.165,0),this.cr.add(ut),this.pedals.push(ut)}xe(e,[.05,.375,-.06],[.05,.385,-.5],.004,s),xe(e,[.05,.205,-.06],[.05,.295,-.5],.004,s);let b=new Ft(new ke(.3,.16,.24),rn("#9a7347",.9));b.position.set(0,.78,-.56),e.add(b),xe(e,[-.1,.7,-.44],[-.1,.7,-.68],.007,s),xe(e,[.1,.7,-.44],[.1,.7,-.68],.007,s);for(let Y of[-1,1])xe(e,[Y*.1,.7,-.62],[Y*.06,.34,-.5],.006,s);let _=new Ft(new ke(.06,.03,.012),new ni({color:"#7a120c",emissive:"#ff2a1a",emissiveIntensity:.8}));_.position.set(0,.68,-.69),e.add(_);let R=rn("#a8714d",.6),N=rn("#2f5673",.85),D=rn("#3a3b40",.9),O=rn("#e8e6e0",.6),G=rn("#f2efe8",.35);this.body=new Me,e.add(this.body);let k=this.body;this.arms=new Me,e.add(this.arms);let tt=new Ws([[0,.97,-.27],[0,1.12,-.23],[0,1.28,-.13],[0,1.43,0],[0,1.5,.045]].map(Y=>new Ve(...Y))),q=new Dr(tt,22,1,18),st=q.attributes.position,at=new Ve,ft=[.165,.15,.165,.19,.06],Nt=[.115,.1,.12,.11,.06];for(let Y=0;Y<=22;Y++){let ut=Y/22,Et=Math.min(3,Math.floor(ut*4)),yt=ut*4-Et,Gt=yt*yt*(3-2*yt),j=ft[Et]+(ft[Et+1]-ft[Et])*Gt,rt=Nt[Et]+(Nt[Et+1]-Nt[Et])*Gt;tt.getPointAt(ut,at);for(let P=0;P<=18;P++){let Rt=Y*19+P;st.setXYZ(Rt,(st.getX(Rt)-at.x)*j,at.y+(st.getY(Rt)-at.y)*rt,at.z+(st.getZ(Rt)-at.z)*rt)}}q.computeVertexNormals(),k.add(new Ft(q,N));let Vt=new Ft(new Ue(.165,18,12),D);Vt.scale.set(1,.72,.95),Vt.position.set(0,.985,-.255),k.add(Vt),xe(k,[0,1.46,.02],[0,1.58,.07],.052,R);let Z=new Ft(new Ue(.1,20,16),R);Z.scale.set(.86,1.12,1),Z.position.set(0,1.645,.1),k.add(Z);let lt=new Ft(new Ue(.13,22,12,0,er,0,1.75),G);lt.scale.set(.88,.92,1.16),lt.position.set(0,1.675,.085),lt.rotation.x=.12,k.add(lt);for(let Y of[-.045,0,.045]){let ut=new Ft(new ke(.012,.012,.2),s);ut.position.set(Y,1.79-Math.abs(Y)*.28,.08),ut.rotation.x=.12,k.add(ut)}let St=new Ft(new Go(.125,.17,6,16),rn("#b98a35",.85));St.scale.set(1,1,.62),St.position.set(0,1.29,-.27),St.rotation.x=.62,k.add(St);for(let Y of[-1,1])xe(k,[Y*.1,1.44,-.09],[Y*.11,1.2,-.06],.018,rn("#8f6a28",.85));this.joint=(Y,ut,Et,yt,Gt)=>{let j=new Ft(new nn(ut,Y,yt,14,1),Et),rt=new Ft(new Ue(ut,14,10),Et);return rt.position.y=yt/2,j.add(rt),Gt.add(j),j.userData.L=yt,j},this.legs=[-1,1].map(Y=>({s:Y,thigh:this.joint(.088,.062,D,.43,k),shin:this.joint(.058,.04,R,.44,k),foot:(()=>{let ut=new Ft(new Ue(.06,14,10),O);return ut.scale.set(.75,.62,2.1),k.add(ut),ut})()})),this.reach=[-1,1].map(Y=>({s:Y,up:this.joint(.056,.044,N,.3,this.arms),fore:this.joint(.042,.03,R,.28,this.arms),hand:(()=>{let ut=new Ft(new Ue(.042,12,10),R);return this.arms.add(ut),ut})()})),this.g.traverse(Y=>{Y.isMesh&&(Y.castShadow=!1,Y.receiveShadow=!0)}),this.flat=new Qn({color:"#05070a",transparent:!0,opacity:.55,depthWrite:!0,depthFunc:Sr,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),this.beam=new Ko("#ffe6b0",0,3.2,.5,.7,1.2),this.beam.castShadow=!1,t.scene.add(this.beam,this.beam.target),this.solid=this.obstacles()}bend(t,e,n,s,r){let o=e.clone().sub(t),a=s.userData.L,l=r.userData.L,c=Math.min(o.length(),a+l-.002);o.normalize();let h=(a*a-l*l+c*c)/(2*c),f=Math.sqrt(Math.max(0,a*a-h*h)),u=n.clone().addScaledVector(o,-n.dot(o)).normalize(),d=t.clone().addScaledVector(o,h).addScaledVector(u,f),g=(x,m,p)=>{x.position.copy(m).add(p).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new Ve(0,1,0),p.clone().sub(m).normalize())};g(s,t,d),g(r,d,t.clone().addScaledVector(o,c))}pose(){this.cr.rotation.x=this.crank;for(let s of this.pedals)s.rotation.x=-this.crank;let[t,e,n]=this.bb;for(let s of this.legs){let r=Math.cos(this.crank),o=Math.sin(this.crank),a=e+s.s*.165*r,l=n+s.s*.165*o,c=new Ve(s.s*.115,a+.085,l-.05);this.bend(new Ve(s.s*.1,.985,-.24),c,new Ve(s.s*.12,.3,1),s.thigh,s.shin),s.foot.position.set(s.s*.115,a+.045,l+.015),s.foot.rotation.x=.12+.18*o*s.s}this.fork.updateMatrix();for(let s of this.reach){let r=new Ve(s.s*.285,.185,-.065).applyMatrix4(this.fork.matrix);s.hand.position.copy(r),this.bend(new Ve(s.s*.185,1.4,-.01),r,new Ve(s.s*.28,-1,-.45),s.up,s.fore)}}obstacles(){let t=[[0,0,1.02]];for(let[e,n]of this.isle.trunks)t.push([e,n,.035]);return t}near(){let t=-1,e=9;return le.forEach((n,s)=>{let r=Math.hypot(n.x-this.x,n.z-this.z);r<e&&(e=r,t=s)}),[t,e]}height(t,e){let n=Math.hypot(t,e),s=Math.atan2(t,-e),r=ii(n,s),o=this.lot;if(o){let a=Math.sin(o.a),l=Math.cos(o.a),c=t-o.x,h=e-o.z;Math.abs(c*l+h*a)<o.width/2&&Math.abs(c*a-h*l)<Ln/2&&(r=Math.max(r,o.y))}return r}place(){let t=Math.hypot(this.x,this.z),e=(Math.atan2(this.x,-this.z)+er)%er,n=Math.round(e/Zt)%12,s=Math.abs(t*Math.sin(e-Math.round(e/Zt)*Zt));if(t<3.6)return"Lighthouse Square";let r=Ne.findIndex(o=>Math.abs(o-t)<.22);return s<.24&&t<Te(e)-.5?`${Pi[n]} Avenue`:r>=0?["Square Road","Middle Ring","Outer Ring"][r]:t>Te(e)-.05?"The beach":t>Te(e)-.6?"Coast Path":`${Pi[Math.floor(e/Zt)%12]}`}start(t,e=4.5){this.x=e*Math.sin(t)-.07*Math.cos(t),this.z=-e*Math.cos(t)-.07*Math.sin(t),this.h=t,this.v=0,this.steer=0,this.route=null,this.g.visible=!0,this.fresh=!0,this.lot=null,this.y=this.height(this.x,this.z)}stop(){this.g.visible=!1,this.beam.intensity=0,this.shadow&&(this.shadow.visible=!1)}tour(t){let e=[],n=(o,a,l=0)=>e.push([o*Math.sin(a)+l*Math.cos(a),-o*Math.cos(a)+l*Math.sin(a)]),s=Math.round(t/Zt);for(let o=0;o<12;o++,s++){let a=s*Zt,l=a+Zt,c=o%2===0,h=Te(a)-.33;if(c){for(let f=4.1;f<h-.25;f+=.12)n(f,a,-.07);for(let f=.03;f<.985;f+=.015)n(Te(a+Zt*f)-.33,a+Zt*f)}else{let f=Ne[o%4===1?1:0];for(let u=h-.25;u>f+.1;u-=.12)n(u,a,.07);for(let u=.02;u<.98;u+=.012*4/f*2)n(f+.07,a+Zt*u)}}this.route=e,this.leg=0;let r=1e9;e.forEach(([o,a],l)=>{let c=Math.hypot(o-this.x,a-this.z);l<260&&c<r&&(r=c,this.leg=l)})}steerFor(){let t=this.route,e=.16+this.v*.5,n=this.leg;for(;n<t.length-1&&Math.hypot(t[n][0]-this.x,t[n][1]-this.z)<e;)n++;if(this.leg=n,n>=t.length-1)return this.tour((Math.atan2(this.x,-this.z)+er)%er),{go:.6,turn:0};let s=Math.atan2(t[n][0]-this.x,-(t[n][1]-this.z)),r=Sf(s-this.h),o=t[Math.min(t.length-1,n+5)],a=Math.abs(Sf(Math.atan2(o[0]-this.x,-(o[1]-this.z))-this.h));return{go:this.v>Math.max(.14,.42-a*.3)?-.15:.8,turn:ca(r*2.6,-1,1)}}step(t){if(this.route&&(this.jam=this.v<.04?(this.jam||0)+t:0,this.jam>1.4)){let D=this.route,O=Math.min(D.length-2,this.leg);[this.x,this.z]=D[O],this.h=Math.atan2(D[O+1][0]-this.x,-(D[O+1][1]-this.z)),this.v=.15,this.jam=0,this.fresh=!0}let e=this.route?this.steerFor():this.in,n=Math.hypot(this.x,this.z),s=Math.atan2(this.x,-this.z),[r]=this.near();this.nearest=r;let o=le[r],a=Math.sin(o.a),l=Math.cos(o.a),c=(this.x-o.x)*l+(this.z-o.z)*a,h=(this.x-o.x)*a-(this.z-o.z)*l;this.lot=o;let f=Math.abs(c)<o.width/2&&Math.abs(h)<Ln/2,u=n>Te(s)-.02,d=(e.fast?.72:.46)*(u?.45:f?.6:1);e.go>0?this.v+=(d-this.v)*t*1.1*e.go:e.go<0?this.v+=(this.v>.01?-.75:-.1)*t*-e.go:this.v-=this.v*t*.35,this.v-=Math.sin(this.pitch)*t*.35,this.v>d&&(this.v+=(d-this.v)*t*2.2),this.v=ca(this.v,-.07,.9),!e.go&&Math.abs(this.v)<.004&&(this.v=0),this.steer+=(e.turn-this.steer)*Math.min(1,t*5.5);let g=2.5/(1+Math.abs(this.v)*2.6),x=ca(Math.abs(this.v)/.09);this.h+=this.steer*g*x*t*Math.sign(this.v||1);let m=this.x+Math.sin(this.h)*this.v*t,p=this.z-Math.cos(this.h)*this.v*t,M=!1,y=this.isle.days[r];if(y&&y!=="meadow"&&!(y.kind===3&&y.size<3)&&!(y.kind===5&&y.size===1)){let D=(m-o.x)*l+(p-o.z)*a,O=(m-o.x)*a-(p-o.z)*l,G=Math.min(.43,o.width/2-.04),k=.44;if(Math.abs(D)<G&&Math.abs(O)<k){let tt=D,q=O;G-Math.abs(D)<k-Math.abs(O)?tt=Math.sign(D)*G:q=Math.sign(O)*k,m=o.x+tt*l+q*a,p=o.z+tt*a-q*l,M=!0}}for(let[D,O,G]of this.solid){let k=Math.hypot(m-D,p-O);k<G&&(m=D+(m-D)/(k||1)*G,p=O+(p-O)/(k||1)*G,M=!0)}let L=Math.hypot(m,p),T=Te(Math.atan2(m,-p))+.72;L>T&&(m*=T/L,p*=T/L,M=!0),M&&(this.v*=Math.exp(-t*5)),this.x=m,this.z=p;let A=.026,w=this.height(m,p),b=this.height(m+Math.sin(this.h)*A,p-Math.cos(this.h)*A),_=this.height(m-Math.sin(this.h)*A,p+Math.cos(this.h)*A),R=Math.min(1,t*12);this.y+=(Math.max(w,(b+_)/2)-this.y)*(this.fresh?1:R),this.pitch+=(Math.atan2(b-_,2*A)-this.pitch)*Math.min(1,t*7),this.roll+=(-this.steer*Math.min(.42,Math.abs(this.v)*.95)-this.roll)*Math.min(1,t*6),this.crank+=e.go>0?this.v*t/(.34*.05)*.42:0;let N=this.v*t/(.337*.05);this.wheels.forEach(D=>{D.rotation.z-=N}),this.fork.rotation.y=-this.steer*.42*ca(1.15-this.v*1.5,.25,1),this.g.position.set(m,this.y,p),this.g.rotation.set(0,Math.PI-this.h,0,"YXZ"),this.g.rotation.x=-this.pitch,this.lean.rotation.z=-this.roll,this.lean.position.y=0,this.pose(),this.shade(),this.view(t)}view(t){let e=Math.sin(this.h),n=-Math.cos(this.h),s=this.isle.cam,r=this.first;this.body.visible=!r,this.arms.visible=!r;let o=new Ve,a=new Ve;if(r)o.set(this.x-e*.0035,this.y+.0715,this.z-n*.0035),a.set(this.x+e*.5,this.y+.043+Math.sin(this.pitch)*.4,this.z+n*.5);else{let f=this.isle.cam.aspect<.8?.3:.25;o.set(this.x-e*f,this.y+.105,this.z-n*f);let u=this.height(o.x,o.z)+.04;o.y=Math.max(o.y,u),a.set(this.x+e*.22,this.y+.072+Math.sin(this.pitch)*.15,this.z+n*.22)}let l=this.fresh?1:1-Math.exp(-t*(r?26:5.2)),c=this.fresh?1:1-Math.exp(-t*(r?16:8));if(this.eye.lerp(o,l),this.look.lerp(a,c),this.fresh=!1,!r){let f=this.eye.x-this.x,u=this.eye.z-this.z,d=Math.hypot(f,u),g=.36;d>g&&(this.eye.x=this.x+f/d*g,this.eye.z=this.z+u/d*g)}s.position.copy(this.eye),s.up.set(Math.cos(this.h)*this.roll*(r?.5:.12),1,Math.sin(this.h)*this.roll*(r?.5:.12)).normalize(),s.lookAt(this.look),s.up.set(0,1,0),s.near=.012,s.far=1500,s.fov=(s.aspect<.8?70:r?66:52)+this.v*16,s.clearViewOffset(),s.updateProjectionMatrix();let h=this.isle.m.u.uLit.value;this.lampM.emissiveIntensity=.2+h*5,this.beam.intensity=h*1.3,this.beam.position.set(this.x+e*.03,this.y+.05,this.z+n*.03),this.beam.target.position.set(this.x+e*.6,this.y-.01,this.z+n*.6)}shade(){let t=this.isle.m.u.uSunDir.value,e=Math.max(.12,t.y);this.shadow||(this.shadow=new Me,this.shadow.matrixAutoUpdate=!1,this.isle.scene.add(this.shadow),this.pairs=[],this.g.traverse(d=>{if(d.isMesh){let g=new Ft(d.geometry,this.flat);g.matrixAutoUpdate=!1,g.renderOrder=1,g.frustumCulled=!1,this.shadow.add(g),this.pairs.push([d,g])}}),this.press=new Qt);let n=this.y+.0012,s=t.x/e,r=t.z/e,o=Math.tan(this.pitch),a=Math.sin(this.h)*o,l=-Math.cos(this.h)*o,c=1+0*a,h=1-a*s-l*r,f=n-a*this.x-l*this.z,u=[a/h,-1/h,l/h,f/h];this.press.set(1+s*u[0],s*u[1],s*u[2],s*u[3],u[0]+0,1+u[1],u[2],u[3],r*u[0],r*u[1],1+r*u[2],r*u[3],0,0,0,1),this.shadow.visible=this.g.visible,this.flat.opacity=.55*(1-this.isle.m.u.uLit.value*.75),this.g.updateMatrixWorld(!0);for(let[d,g]of this.pairs)g.visible=d.visible&&(this.body.visible||!this.under(d)),g.matrixWorld.multiplyMatrices(this.press,d.matrixWorld),g.matrixWorldNeedsUpdate=!1,g.matrixWorldAutoUpdate=!1}under(t){for(let e=t.parent;e;e=e.parent)if(e===this.body)return!0;return!1}};var jv=140,Qv=60,Br=class{constructor(t,e,n,s,r){this.n=0,this.cap=r,this.at=new Float32Array(r*16),this.tint=new Float32Array(r*3).fill(1),this.ball=new Float32Array(r*4),this.was=new Uint8Array(r),this.lod=new Uint8Array(r),this.now=new Uint8Array(r),this.stale=!0;let o=new Rn,a=new un;for(let l of[e.body,e.leaf])l&&(l.computeBoundingBox(),a.union(l.boundingBox));a.getBoundingSphere(o),this.mid=o.center,this.rad=o.radius,this.levels=[e,...e.lite].map(l=>{let c=new Cn(new Float32Array(r*16),16).setUsage(Pc),h=new Cn(new Float32Array(r*3),3).setUsage(Pc),f={at:c,tint:h,meshes:[],seen:0,all:0};for(let[u,d]of[[l.body,n],[l.leaf,s]])if(u){let g=new Ii(u,d,0);g.instanceMatrix=c,d===n&&(g.instanceColor=h),g.count=0,g.frustumCulled=!1,g.castShadow=g.receiveShadow=!0,g.layers.enable(d===n?2:3),g.onBeforeShadow=()=>{g.count=f.all},g.onAfterShadow=()=>{g.count=f.seen},f.meshes.push(g),t.add(g)}return f}),this.meshes=this.levels[0].meshes}set(t,e){let n=e.elements,s=t*4,r=this.mid;this.at.set(n,t*16),this.ball[s]=n[0]*r.x+n[4]*r.y+n[8]*r.z+n[12],this.ball[s+1]=n[1]*r.x+n[5]*r.y+n[9]*r.z+n[13],this.ball[s+2]=n[2]*r.x+n[6]*r.y+n[10]*r.z+n[14],this.ball[s+3]=this.rad*Math.max(Math.hypot(n[0],n[1],n[2]),Math.hypot(n[4],n[5],n[6]),Math.hypot(n[8],n[9],n[10]))+.02,this.stale=!0}color(t,e){this.tint[t*3]=e.r,this.tint[t*3+1]=e.g,this.tint[t*3+2]=e.b,this.stale=!0}size(t){this.n=t,this.stale=!0}cull(t){let{ball:e,was:n,now:s,lod:r,n:o}=this,a=!this.stale&&!t.shade;for(let l=0;l<o;l++){let c=l*4,h=e[c],f=e[c+1],u=e[c+2],d=e[c+3],g=0;if(t.all)g=3;else{let x=t.sees(h,f,u,d);if(x||t.shade&&t.shades(h,f,u,d)){let m=t.k/Math.max(.05,Math.hypot(h-t.x,f-t.y,u-t.z)-d),p=r[l];r[l]=m>jv*(p===0?.92:1)?0:m>Qv*(p<2?.92:1)?1:2,g=r[l]+(x?1:4)}}s[l]=g,(g<4?g!==n[l]:n[l])&&(a=!1),n[l]=g<4?g:0}a||(this.stale=!!t.all,this.levels.forEach((l,c)=>{let h=0,f=u=>{l.at.array.set(this.at.subarray(u*16,u*16+16),h*16),l.tint.array.set(this.tint.subarray(u*3,u*3+3),h*3),h++};for(let u=0;u<o;u++)s[u]===c+1&&f(u);if(l.seen=h,t.shade)for(let u=0;u<o;u++)s[u]===c+4&&f(u);l.all=h;for(let u of l.meshes)u.count=l.seen,u.visible=h>0;if(h)for(let[u,d]of[[l.at,16],[l.tint,3]])u.clearUpdateRanges(),u.addUpdateRange(0,h*d),u.needsUpdate=!0}))}},ua=class{constructor(){this.f=new Ki,this.m=new Qt,this.p=new Float32Array(20),this.a=new U,this.b=new U,this.all=!1,this.shade=!1}look(t,e){t.updateMatrixWorld(),this.f.setFromProjectionMatrix(this.m.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),[0,1,2,3,5].forEach((n,s)=>{let r=this.f.planes[n];this.p.set([r.normal.x,r.normal.y,r.normal.z,r.constant],s*4)}),{x:this.x,y:this.y,z:this.z}=t.position,this.k=e/(2*Math.tan(t.fov*Math.PI/360)),this.all=!1}sees(t,e,n,s){let r=this.p;for(let o=0;o<20;o+=4)if(r[o]*t+r[o+1]*e+r[o+2]*n+r[o+3]<-s)return!1;return!0}sun(t,e,n){this.a.set(t.z,0,-t.x).normalize(),this.b.crossVectors(t,this.a),this.t=e,this.span=n}shades(t,e,n,s){t-=this.t.x,e-=this.t.y,n-=this.t.z;let{a:r,b:o,span:a}=this;return Math.abs(r.x*t+r.z*n)<a+s&&Math.abs(o.x*t+o.y*e+o.z*n)<a+s}};var t_="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }",fa=class{constructor(t){this.r=t,this.glow=!0,this.rt=new je(4,4,{type:Pn,samples:4,resolveDepthBuffer:!1});let e=()=>new je(4,4,{type:Pn,depthBuffer:!1});this.a=[e(),e()],this.b=[e(),e()];let n=(s,r,o={})=>new Ks(new Se({uniforms:s,vertexShader:t_,fragmentShader:r,depthTest:!1,depthWrite:!1,toneMapped:!1,...o}));this.bright=n({t:{value:null},px:{value:new nt}},"uniform sampler2D t; uniform vec2 px; varying vec2 v; void main(){ vec3 s = vec3(0.); float n = 0.; for (int i = 0; i < 4; i++) { vec3 c = min(texture2D(t,v+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.)).rgb,vec3(12.)); float l = dot(c,vec3(.3,.6,.1)), w = 1./(1.+l); s += c*smoothstep(1.5,1.9,l)*w; n += w; } gl_FragColor = vec4(s/n,1.); }"),this.blur=n({t:{value:null},d:{value:new nt}},"uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c = texture2D(t,v).rgb*.227; c += (texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c += (texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703; gl_FragColor = vec4(c,1.); }"),this.last=n({t:{value:null},a:{value:null},b:{value:null},k:{value:1}},`uniform sampler2D t, a, b; uniform float k; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(t,v).rgb+(texture2D(a,v).rgb*.16+texture2D(b,v).rgb*.2)*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,{toneMapped:!0})}size(t,e){t=Math.round(t),e=Math.round(e),this.rt.setSize(t,e);let n=(s,r)=>s.forEach(o=>o.setSize(Math.max(1,t/r|0),Math.max(1,e/r|0)));n(this.a,4),n(this.b,12)}render(t,e){let{r:n,rt:s,a:r,b:o}=this,a=(h,f)=>{n.setRenderTarget(f),h.render(n)},l=this.blur.material.uniforms;if(n.setRenderTarget(s),n.render(t,e),this.glow){let h=this.bright.material.uniforms;h.t.value=s.texture,h.px.value.set(1/s.width,1/s.height),a(this.bright,r[0]);for(let[f,u]of[[r[0],r],[r[0],o]])l.t.value=f.texture,l.d.value.set(1/u[0].width,0),a(this.blur,u[1]),l.t.value=u[1].texture,l.d.value.set(0,1/u[0].height),a(this.blur,u[0])}let c=this.last.material.uniforms;c.t.value=s.texture,c.a.value=r[0].texture,c.b.value=o[0].texture,c.k.value=this.glow?1:0,a(this.last,null)}};var On=Math.PI*2,mn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ri=(i,t,e)=>i+(t-i)*e,Ef=i=>(i=mn(i),i*i*(3-2*i)),e_=i=>{i=mn(i);let t=.9;return 1+(t+1)*(i-1)**3+t*(i-1)**2},da=(i,t)=>t+Math.atan2(Math.sin(i-t),Math.cos(i-t)),nr=[[0,3,"#a9c2ff",1.5,2.4,"#052033","#12495a",1,.8,1.5,"#0d1520"],[5,3,"#a9c2ff",1.5,2.4,"#052033","#12495a",1,.8,1.5,"#0d1520"],[6.6,1,"#ffb27c",2.6,1,"#0d3348","#3b8088",.4,.36,1.05,"#a8968a"],[8.6,0,"#fff0da",4.7,1.25,"#07507f","#25aab0",0,.72,1.08,"#9dbbd6"],[15.4,0,"#fff2e0",4.8,1.25,"#07507f","#25aab0",0,.84,1.08,"#9dbbd6"],[17.4,1,"#ffc080",4.9,1.35,"#0c4a6c","#36979a",.08,.46,1.1,"#b39c88"],[18.7,2,"#ff9862",1.7,1.15,"#12283d","#3c6470",.8,.26,1.15,"#75616c"],[20.2,3,"#a9c2ff",1.5,2.4,"#052033","#12495a",1,.8,1.5,"#0d1520"],[24,3,"#a9c2ff",1.5,2.4,"#052033","#12495a",1,.8,1.5,"#0d1520"]].map(i=>i.map(t=>typeof t=="string"?new Dt(t):t)),pa=class i{static async make(t,e){return new i(t,await df(),e)}constructor(t,e,{still:n=!1}={}){this.canvas=t,this.still=n,this.tex=e;let s=Math.min(innerWidth,innerHeight)<500;this.level=s?1:3,vf(s?.5:1),this.r=new No({canvas:t,antialias:s,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Mc,this.r.shadowMap.autoUpdate=!1,this.r.toneMapping=Sc,this.r.info.autoReset=!1,this.scene=new Gs,this.cam=new Be(26,1,5,4e3),this.fog=this.scene.fog=new Oo("#9fb3c8",.0022),this.view={a:0,el:.66,d:80,x:0,y:0,z:0,ox:0,oy:0,sun:.9},this.goal={...this.view},this.pace=3,this.t=0,this.days=Array(365).fill(null),this.born=new Float32Array(365).fill(-9),this.today=-1,this.dirty=!0,this.puffs=[],this.herds=[],this.eye=new ua,this.m=pf(e),this.mat=this.m.solid,this.lit=this.m.u.uLit,this.pm=new Hs(this.r),this.envScene=new Gs,this.envScene.add(new Ft(new Ue(10,48,24),this.m.around));let r=new Ft(new Ue(10,48,24),this.m.dome);r.frustumCulled=!1,r.renderOrder=.9,this.scene.add(r),this.lights(),this.ground(),this.sea(),this.numbers(),this.names(),this.town(),this.extras(),this.bike=new ha(this),this.post=new fa(this.r),this.trace=new sa(this,s),this.quality(this.level),this.setHour(10),this.paint(),this.controls(),this.resize()}quality(t){this.level=t,this.post.glow=t>2,this.m.u.uRays.value=t>2?1:0,this.w&&this.resize()}lights(){this.sun=new Ur,this.sun.castShadow=!0;let t=this.level===1?2048:4096;this.sun.shadow.mapSize.set(t,t),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.008,this.sun.shadow.radius=2,this.sun.layers.enableAll(),this.scene.add(this.sun,this.sun.target)}setHour(t){t=(t%24+24)%24,this.hour=t;let e=Math.max(0,nr.findIndex((l,c)=>c<nr.length-1&&t>=nr[c][0]&&t<=nr[c+1][0])),n=nr[e],s=nr[e+1],r=(t-n[0])/(s[0]-n[0]),o=this.m.u,a=l=>n[l]instanceof Dt?n[l].clone().lerp(s[l],r):ri(n[l],s[l],r);o.uSkyA.value=this.tex.skies[n[1]],o.uSkyB.value=this.tex.skies[s[1]],o.uSkyMix.value=n[1]===s[1]?0:Ef(r),this.sun.color.copy(a(2)),this.sun.intensity=a(3),o.uSkyGain.value=a(4),o.uDeep.value.copy(a(5)),o.uShallow.value.copy(a(6)),this.lit.value=a(7),o.uDay.value=1-.9*this.lit.value,o.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity),this.sunEl=a(8),this.r.toneMappingExposure=a(9),this.fog.color.copy(a(10)),this.sunKey="",this.trace&&Math.abs((this.tracedAt??-9)-t)>.2&&(this.tracedAt=t,this.trace.stale=!0),(this.envAt===void 0||Math.abs(this.envAt-t)>(this.quick?1:.3))&&this.bounce(),this.numU.uInk.value.set("#f4f2e6").multiplyScalar(ri(.75,.16,this.lit.value)),this.beam&&(this.beam.material.uniforms.k.value=this.lit.value);for(let l of this.labels)l.material.opacity=.5-.2*this.lit.value}bounce(){this.envAt=this.hour;let t=this.env;this.env=this.pm.fromScene(this.envScene,0,.1,50),this.scene.environment=this.env.texture,t?.dispose()}ground(){let r=[],o=[];for(let T=0;T<=104;T++)for(let A=0;A<=420;A++){let w=A/420*On,b=Te(w),_=T<=74?(b-.4)*T/74:b-.4+(T-74)/30*3.4;if(r.push(_*Math.sin(w),ii(_,w),-_*Math.cos(w)),T<104&&A<420){let R=T*421+A;o.push(R,R+420+1,R+1,R+1,R+420+1,R+420+2)}}let a=new se;a.setAttribute("position",new Ot(r,3)),a.setIndex(o),a.computeVertexNormals(),a.attributes.normal.getY(5e3)<0&&(o.reverse(),a.setIndex(o),a.computeVertexNormals());let l=a.index.array,c=Array.from({length:12},()=>[]);for(let T=0;T<l.length;T+=3){let A=Math.min(l[T]%421,l[T+1]%421,l[T+2]%421);c[Math.min(11,Math.floor(A/420*12))].push(l[T],l[T+1],l[T+2])}c.forEach((T,A)=>{let w=new se;for(let R of["position","normal"])w.setAttribute(R,a.attributes[R]);w.setIndex(T);let b=(A+.5)*Zt;w.boundingSphere=new Rn(new U(9.4*Math.sin(b),0,-9.4*Math.cos(b)),10.2);let _=new Ft(w,this.m.land);_.receiveShadow=!0,_.renderOrder=.5,_.layers.enable(2),this.scene.add(_)});let h=[],f=[],u=[],d=[],g=[],x=[],m=4;this.tileAt=[];let p=new Dt("#e2dccf");for(let T of le){let A=h.length/3,w=T.y,b=.02,_=T.a-T.half+b/T.r,R=T.a+T.half-b/T.r,N=T.r-Ln/2+b,D=T.r+Ln/2-b,O=(st,at,ft)=>[st*Math.sin(at),ft,-st*Math.cos(at)],G=Di(D)-.03,k=Di(N)-.03,tt=(st,at,ft,Nt)=>{for(let Vt of[0,1,2,0,2,3])h.push(...st[Vt]),f.push(...at),u.push(...ft?ft[Vt]:[0,0],T.width-.04,Ln-.04),d.push(Nt),g.push(p.r,p.g,p.b),x.push(0)};for(let st=0;st<m;st++){let at=st/m,ft=(st+1)/m,Nt=ri(_,R,at),Vt=ri(_,R,ft);tt([O(N,Nt,w),O(N,Vt,w),O(D,Vt,w),O(D,Nt,w)],[0,1,0],[[at,0],[ft,0],[ft,1],[at,1]],C.LOT)}let q=h.length/3;for(let st=0;st<m;st++){let at=ri(_,R,st/m),ft=ri(_,R,(st+1)/m),Nt=(at+ft)/2,Vt=[Math.sin(Nt),0,-Math.cos(Nt)];tt([O(D,at,w),O(D,ft,w),O(D,ft,G),O(D,at,G)],Vt,0,C.CONCRETE),tt([O(N,ft,w),O(N,at,w),O(N,at,k),O(N,ft,k)],Vt.map(Z=>-Z),0,C.CONCRETE)}tt([O(N,_,w),O(D,_,w),O(D,_,G),O(N,_,k)],[-Math.cos(_),0,-Math.sin(_)],0,C.CONCRETE),tt([O(D,R,w),O(N,R,w),O(N,R,k),O(D,R,G)],[Math.cos(R),0,Math.sin(R)],0,C.CONCRETE),this.tileAt.push([A,q])}let M=new se,y=(T,A,w)=>M.setAttribute(T,new Ot(A,w));y("position",h,3),y("normal",f,3),y("aWin",u,4),y("aMat",d,1),y("color",g,3),y("aWall",x,1),this.tileC=M.attributes.color,this.tileG=M.attributes.aWall;let v=this.mat.clone();v.onBeforeCompile=this.mat.onBeforeCompile,v.side=Ke;let L=new Ft(M,v);L.receiveShadow=!0,L.renderOrder=.4,L.layers.enable(2),this.scene.add(L)}sea(){let t=new es(12,3e3,128,24),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=Math.hypot(e.getX(s),e.getY(s)),o=12*Math.pow(250,(r-12)/2988);e.setXY(s,e.getX(s)/r*o,e.getY(s)/r*o)}t.rotateX(-Math.PI/2);let n=new Ft(t,this.m.sea);n.renderOrder=1,n.frustumCulled=!1,this.scene.add(n)}numbers(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");this.numCanvas=t,this.numTex=new Tr(t),this.numTex.anisotropy=8,this.drawNumbers=()=>{e.clearRect(0,0,1024,512),e.font='600 104px "Barlow Condensed"',e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let a=0;a<31;a++)e.fillText(a+1,a%8*128+64,(a>>3)*128+70);this.numTex.needsUpdate=!0},this.drawNumbers();let n=new jo,s=new ti(.5,.5);n.index=s.index,n.attributes.position=s.attributes.position,n.attributes.uv=s.attributes.uv;let r=new Float32Array(365*4);le.forEach((a,l)=>r.set([a.x,a.y+.0025,a.z,a.d-1],l*4)),n.setAttribute("at",new Cn(r,4)),this.numOn=new Cn(new Float32Array(365),1),n.setAttribute("on",this.numOn),n.instanceCount=365,this.numU={map:{value:this.numTex},uA:{value:0},uInk:{value:new Dt("#4c6b2f")}};let o=new Ft(n,new Se({uniforms:this.numU,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec4 at; attribute float on; uniform float uA; varying vec2 u; varying float o; void main(){ float c=cos(uA), s=sin(uA); vec2 q=vec2(position.x,-position.y); q=vec2(c*q.x-s*q.y, s*q.x+c*q.y); vec2 k=vec2(mod(at.w,8.), floor(at.w/8.)); u=(k+vec2(uv.x,1.-uv.y))/vec2(8.,4.); u.y=1.-u.y; o=on; gl_Position=projectionMatrix*viewMatrix*vec4(at.x+q.x, at.y, at.z+q.y, 1.); }",fragmentShader:`uniform sampler2D map; uniform vec3 uInk; varying vec2 u; varying float o; void main(){ gl_FragColor=vec4(uInk, texture2D(map,u).a*o);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));o.frustumCulled=!1,this.scene.add(o),this.numMesh=o}names(){this.labels=[],this.drawNames=()=>this.labels.forEach(t=>t.userData.draw()),Pi.forEach((t,e)=>{let n=document.createElement("canvas");n.width=1024,n.height=128;let s=n.getContext("2d"),r=new Tr(n);r.anisotropy=8,r.colorSpace=Fe;let o=()=>{s.clearRect(0,0,1024,128),s.font='600 108px "Barlow Condensed"',s.letterSpacing="26px",s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText(t.toUpperCase(),525,70),r.needsUpdate=!0};o();let a=(e+.5)*Zt;for(let l of[!1,!0]){let f=.2222222222222222,u=24,d=[],g=[],x=[];for(let M=0;M<=u;M++)for(let y=0;y<2;y++){let v=a+(M/u*2-1)*f,L=y?18.5:17.5;d.push(L*Math.sin(v),.03,-L*Math.cos(v)),g.push(l?1-M/u:M/u,l?1-y:y)}for(let M=0;M<u;M++){let y=M*2;x.push(y,y+2,y+1,y+1,y+2,y+3)}let m=new se;m.setAttribute("position",new Ot(d,3)),m.setAttribute("uv",new Ot(g,2)),m.setIndex(x);let p=new Ft(m,new Qn({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ke}));p.renderOrder=2,p.userData={mid:a,front:l,draw:o},this.labels.push(p),this.scene.add(p)}})}town(){this.sets={};let t=(n,s,r)=>{let o=new Br(this.scene,s,this.mat,this.m.leaf,r),a={list:[],herd:o,meshes:o.meshes};this.herds.push(o),a.top=Math.max(.12,s.body.boundingBox.max.y),this.sets[n]=a};for(let n=0;n<6;n++)for(let s=1;s<=3;s++)t(`${n}${s}`,_f(n,s),365);for(let n=0;n<12;n++)t(`w${n}`,Mf(n),31);this.seeds=le.map(n=>{let s=Ui(n.day+11);return{tint:s(),high:.97+s()*.06,turn:s()<.3?Math.PI:0,spin:Math.floor(s()*2)*Math.PI}});let e=new Ue(.07,10,8);this.puffMesh=new Ii(e,new Yo({color:"#d9cdb8",transparent:!0,opacity:.28,depthWrite:!1}),240),this.puffMesh.count=0,this.puffMesh.frustumCulled=!1,this.scene.add(this.puffMesh)}extras(){let t=(A,w=0,b=!1)=>{let _=new Me;for(let[R,N]of[[A.body,this.mat],[A.leaf,this.m.leaf]])if(R){let D=new Ft(R,N);D.castShadow=D.receiveShadow=!0,b||D.layers.enable(N===this.mat?2:3),_.add(D)}return _.position.y=w,this.scene.add(_),_},e=(A,w)=>{let b=new be,_=new Br(this.scene,A,this.mat,this.m.leaf,w.length);_.size(w.length),w.forEach(([R,N,D,O,G=1],k)=>{b.position.set(R,N,D),b.rotation.y=O,b.scale.setScalar(G),b.updateMatrix(),_.set(k,b.matrix)}),this.herds.push(_)};t(bf(),Di(0));let n=Ui(77),s=[],r=[[],[],[]],o=[],a=[[],[],[]];this.trunks=[];let l=(A,w,b)=>{let _=w*Math.sin(A)+b*Math.cos(A),R=-w*Math.cos(A)+b*Math.sin(A),N=Math.hypot(_,R);return[_,ii(N,Math.atan2(_,-R)),R]};for(let A=0;A<12;A++){let w=A*Zt,b=Te(w)-.55;for(let _=0;4.45+_*Li<b;_++){let R=_%2?-1:1,N=4.45+_*Li;s.push([...l(w,N,R*.19),-w+(R>0?-Math.PI/2:Math.PI/2)]);for(let D of[-1,1]){let O=N+.45;if(O<b&&Ne.every(G=>Math.abs(G-O)>.33)){let G=l(w,O,D*.285);r[Math.floor(n()*3)].push([...G,n()*6.28,.85+n()*.35]),this.trunks.push([G[0],G[2]])}}}A%2&&o.push([...l(w,5.35,.24),-w-Math.PI/2])}for(let A of Ne){let w=Math.floor(On*A/Li+.5);for(let b=0;b<w;b++){let _=b/w*On;if(Math.abs(Math.atan2(Math.sin(_*12),Math.cos(_*12)))/12*A<.25)continue;let N=A-.19;s.push([N*Math.sin(_),Di(N),-N*Math.cos(_),Math.PI-_])}}let c=A=>{let w=new Mn(31);return A(w),w.done()};e(c(A=>A.lamp(0,0,.25)),s),e(c(A=>A.bench(0,0)),o),[["#8fae5a","#7e9a4c"],["#a3b85c","#8aa552"],["#7a9a48","#93ad55"]].forEach((A,w)=>{let b=new Mn(51+w);b.tree(0,0,.36,A,{wide:.27,n:15}),e(b.done(),r[w])});for(let A=0;A<74;A++){let w=n()*On;if(Math.abs((w%Zt+Zt)%Zt-Zt/2)>.235)continue;let _=.06+n()*.3,R=Te(w)+_;a[A%3].push([R*Math.sin(w),ii(R,w),-R*Math.cos(w),n()*6.28,.8+n()*.45]),this.trunks.push([R*Math.sin(w),-R*Math.cos(w)])}a.forEach((A,w)=>{let b=new Mn(61+w);b.palm(0,0,.42+w*.05),e(b.done(),A)});let h=new Mn(22);for(let A=0;A<90;A++){let w=n()*On,b=Te(w)+.75+n()*.75,_=.02+n()**3*.1;h.rock(_,b*Math.sin(w),ii(b,w)+_*.2,-b*Math.cos(w),n()<.5?"#ffffff":"#d8d2c6")}for(let A=0;A<26;A++){let w=n()*On;if(Math.abs((w%Zt+Zt)%Zt-Zt/2)>.2)continue;let _=Te(w)+.42+n()*.14,R=ii(_,w),N=_*Math.sin(w),D=-_*Math.cos(w),O=["#d9604a","#f1ead8","#3f86a0","#eab02a"][A%4];h.tube([N,R,D],[N+.004,R+.11,D],.0022,C.PAINT,"#f1ead8",{seg:5}),h.put(new Qi(.055,.026,10,1,!0),C.PAINT,O,N+.004,R+.11,D);for(let G of[-.04,.04])h.box(.03,.003,.085,N+G*Math.cos(w),R+.004,D+G*Math.sin(w),C.PAINT,A%2?"#f4efe4":O,{ry:-w})}for(let A=0;A<12;A+=1){let w=A*Zt,b=Te(w)+.3,_=A%3?.95:1.7,R=N=>[N*Math.sin(w),-N*Math.cos(w)];for(let N=0;N<_/.04;N++){let[D,O]=R(b+N*.04);h.box(.1,.006,.036,D,.075,O,C.WOOD,N%3?"#ffffff":"#e6d8c4",{ry:-w})}for(let N=0;N<_/.2;N++)for(let D of[-.046,.046]){let[O,G]=R(b+.05+N*.2);h.cyl(.006,.32,O+D*Math.cos(w),-.22,G+D*Math.sin(w),C.WOOD,"#a89880",{seg:7})}}t(h.done());let f=new Mn(23),u=new ei;u.moveTo(0,.24),u.bezierCurveTo(.075,.1,.075,-.1,.05,-.2),u.lineTo(-.05,-.2),u.bezierCurveTo(-.075,-.1,-.075,.1,0,.24);let d=new qs(u,{depth:.07,bevelEnabled:!1,curveSegments:10}),g=d.attributes.position;for(let A=0;A<g.count;A++)g.getZ(A)<.01&&g.setXY(A,g.getX(A)*.45,g.getY(A)*.82);d.rotateX(-Math.PI/2),f.put(d,C.PAINT,"#f5f3ee",0,-.02,0,{flat:!0}),f.box(.06,.022,.14,0,.05,-.01,C.PAINT,"#f5f3ee",{flat:!0}).box(.075,.003,.36,0,.05,-.01,C.WOOD,"#e8c79a").tube([0,.05,.03],[0,.66,.03],.004,C.METAL,"#e6e6e6").tube([0,.1,.03],[0,.1,-.2],.003,C.METAL,"#e6e6e6");for(let[A,w,b,_]of[[.022,-.195,.54,.03],[.04,.225,.46,-.026]]){let N=[],D=(G,k)=>{let tt=ri(A,w,G*(1-k));return[_*Math.sin(G*(1-k)*3.14)*(1-k*.4),.11+k*b,tt]};for(let G=0;G<8;G++)for(let k=0;k<8;k++){let tt=[D(G/8,k/8),D((G+1)/8,k/8),D((G+1)/8,(k+1)/8),D(G/8,(k+1)/8)];for(let q of[0,1,2,0,2,3,0,2,1,0,3,2])N.push(...tt[q])}let O=new se;O.setAttribute("position",new Ot(N,3)),f.put(O,C.PAINT,"#fbf9f2",0,0,0,{flat:!0})}let x=f.done();this.boats=[[19.4,.2,.006],[23,2.6,-.005],[20.2,4.4,.006],[27,5.4,.004],[31,1.4,-.004],[25,3.5,.005]].map(([A,w,b])=>({r:A,a:w,v:b,g:t(x,0,!0)}));let m=15.5,p=new nn(.95,.035,m,40,1,!0);p.translate(0,m/2,0),p.rotateX(Math.PI/2),this.beam=new Ft(p,new Se({uniforms:{k:{value:0}},transparent:!0,depthWrite:!1,side:Ke,blending:To,vertexShader:"varying float t; varying vec3 n, v; void main(){ t = position.z/15.5; vec4 p = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }",fragmentShader:`uniform float k; varying float t; varying vec3 n, v; void main(){ float e = pow(clamp(abs(dot(normalize(n),normalize(v))),.0001,1.),2.2); gl_FragColor = vec4(vec3(1.,.86,.58)*e*(.02+k*.34)*pow(clamp(1.-t,.0001,1.),1.7),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.beam.position.y=Di(0)+2.27,this.beam.rotation.order="YXZ",this.beam.renderOrder=3,this.scene.add(this.beam),this.beamA=0,this.beamGoal=0;let M=new Qn({color:"#ffbe2e"}),y=.46,v=.53;this.mark=new Me;let L=new Me;for(let[A,w,b,_]of[[y*2,.02,0,v],[y*2,.02,0,-v],[.02,v*2,y,0],[.02,v*2,-y,0]]){let R=new Ft(new ke(A,.014,w),M);R.position.set(b,.008,_),L.add(R)}this.mark.add(L),this.pin=new Ft(new Ue(.085,24,16),M);let T=new Ft(new Qi(.079,.17,24),M);T.rotation.x=Math.PI,T.position.y=-.113,this.pin.add(T),this.mark.add(this.pin),this.mark.visible=!1,this.scene.add(this.mark)}show(t,{grow:e=!1,stagger:n=0}={}){let s=0;for(let r=0;r<365;r++){let o=this.days[r],a=t[r]??null,l=o===a||o&&a&&o.kind!==void 0&&o.kind===a.kind&&o.size===a.size;this.days[r]=a,!l&&a&&a!=="meadow"&&(this.born[r]=e&&!this.still?this.t+n*s++:-9),!l&&e&&!this.still&&a?.kind!==void 0&&this.puffs.push({i:r,t:this.born[r]})}this.sort()}one(t,e,n=!0){let s=this.days.slice();s[t]=e,this.show(s,{grow:n})}sort(){for(let e in this.sets)this.sets[e].list=[];this.days.forEach((e,n)=>{let s=e==="wild"?`w${le[n].m}`:e?.kind!==void 0?`${e.kind}${e.size}`:null;s&&this.sets[s].list.push(n)});let t=new Dt;for(let e in this.sets){let n=this.sets[e],s=n.herd;s.size(n.list.length),n.list.forEach((r,o)=>{let a=e[0]==="w"?null:Gc[+e[0]];s.color(o,a?t.set(a[Math.floor(this.seeds[r].tint*a.length)]):t.setRGB(1,1,1))})}this.dirty=!0,this.paint()}setToday(t,e){if(this.today=t,this.mark.visible=t>=0&&t<365,this.mark.visible){let n=le[t];this.mark.position.set(n.x,n.y,n.z),this.mark.rotation.y=Math.PI-n.a,this.mark.children[0].scale.x=n.width/.96}this.point(t,e),this.paint()}point(t,e){this.beam.visible=t>=0;let n=le[mn(t,0,364)];this.beamGoal=n.a,e&&(this.beamA=n.a)}paint(){let t=new Dt,e=this.tileC.array,n=new Dt("#f6f0d2"),s=new Dt("#ffffff");for(let r=0;r<365;r++){let o=this.days[r],a=le[r],l=C.GRASS;o==="wild"?(l=Wc[a.m][0],t.set(Wc[a.m][1]),(a.m===0||a.m===11)&&(l=C.STUCCO)):o==="meadow"?t.set("#e4ecd0"):o?(l=xf[o.kind],t.set("#ffffff")):t.copy((a.ring+a.d)%2?s:n).multiplyScalar(1.18);let[c,h]=this.tileAt[r];for(let f=c;f<h;f++)e[f*3]=t.r,e[f*3+1]=t.g,e[f*3+2]=t.b,this.tileG.array[f]=l;this.numOn.array[r]=o?0:.8}this.tileC.needsUpdate=this.tileG.needsUpdate=!0,this.numOn.needsUpdate=!0}place(){let t=!1,e=new be;for(let s in this.sets){let r=this.sets[s],o=s[0]==="w",a=this.dirty;if(!a){for(let l of r.list)if(this.t-this.born[l]<1){a=!0;break}}!a||!r.list.length||(r.list.forEach((l,c)=>{let h=le[l],f=this.seeds[l],u=this.born[l]<-5?1:(this.t-this.born[l])/.7,d=e_(u);u<1&&(t=!0);let g=Math.min(1,h.width/.97);e.position.set(h.x,h.y,h.z),e.rotation.y=Math.PI-h.a+(o?f.spin:f.turn),e.scale.set(g*ri(.6,1,mn(d))||.001,Math.max(.001,d*(o?.85+f.tint*.3:f.high)),g*ri(.6,1,mn(d))||.001),u<=0&&e.scale.setScalar(1e-4),e.updateMatrix(),r.herd.set(c,e.matrix)}),this.r.shadowMap.needsUpdate=this.trace.stale=!0)}this.dirty=t,this.puffs=this.puffs.filter(s=>this.t-s.t<.8);let n=0;for(let s of this.puffs){let r=(this.t-s.t)/.8,o=le[s.i];if(!(r<0))for(let a=0;a<8&&n<240;a++){let l=a/8*On+s.i,c=.3+.4*Ef(r);e.position.set(o.x+c*Math.sin(l),o.y+.03+r*.12,o.z+c*Math.cos(l)),e.rotation.set(0,0,0),e.scale.setScalar(Math.max(.001,Math.sin(Math.min(1,r*1.1)*Math.PI)*.8)),e.updateMatrix(),this.puffMesh.setMatrixAt(n++,e.matrix)}}this.puffMesh.count=n,n&&(this.puffMesh.instanceMatrix.needsUpdate=!0)}fit(t=1){let e=Xu.degToRad(this.cam.fov)/2,n=Math.atan(Math.tan(e)*this.cam.aspect);return t*Math.max((this.cam.aspect<.8?17.8:19.4)/Math.tan(n),15.2/Math.tan(e))}whole(t=this.goal.a,e={}){this.go({a:t,el:this.tilt(),d:this.fit(),x:0,y:-.8,z:0,...e})}tilt(){return this.cam.aspect<.8?.85:.5}focus(t,e={}){let n=le[t],s=this.cam.aspect<.8?1.45:1;this.go({a:n.a+.35,el:.56,d:21*s,x:n.x,y:n.y+.45,z:n.z,...e})}go(t,e=2.6){this.pace=e,t.a!==void 0&&(this.goal.sun=da(t.a+.95,this.view.sun)),Object.assign(this.goal,t),t.a!==void 0&&(this.goal.a=da(t.a,this.view.a)),this.still&&Object.assign(this.view,this.goal)}shift(t,e){this.goal.ox=t,this.goal.oy=e}controls(){let t=this.canvas,e=new Map,n=0,s=0,r=()=>this.riding;t.addEventListener("pointerdown",a=>{r()||(t.setPointerCapture(a.pointerId),e.set(a.pointerId,[a.clientX,a.clientY]),e.size===1&&(n=0),s=0)}),t.addEventListener("pointermove",a=>{let l=e.get(a.pointerId);if(!l)return;let c=a.clientX-l[0],h=a.clientY-l[1];if(e.set(a.pointerId,[a.clientX,a.clientY]),n+=Math.abs(c)+Math.abs(h),e.size===1&&n>5&&(this.pace=14,this.goal.a+=c*.0052*mn(this.goal.d/60,.45,1.2),this.goal.el=mn(this.goal.el+h*.004,.1,1.4),this.onmove?.()),e.size===2){let[f,u]=[...e.values()],d=Math.hypot(f[0]-u[0],f[1]-u[1]);s&&this.zoom(s/d),s=d}});let o=a=>{if(a.type==="pointerup"&&e.size===1&&n<=5){let l=this.pick(a.clientX,a.clientY);this.onpick?.(l)}e.delete(a.pointerId),s=0};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("wheel",a=>{a.preventDefault(),r()||this.zoom(Math.exp(mn(a.deltaY,-60,60)*.0022))},{passive:!1})}zoom(t){let e=this.fit()*1.15;this.pace=9;let n=mn(this.goal.d*t,5,e);this.goal.d=n;let s=mn((n-20)/(e-20));t>1&&s>.5&&(this.goal.x*=.9,this.goal.z*=.9),this.onmove?.()}pick(t,e){let n=this.canvas.getBoundingClientRect(),s=new Qo;s.setFromCamera(new nt((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),this.cam);let r=new un,o=new Qt,a=new be,l=new U,c=new zs,h=-1,f=1e9;return le.forEach((u,d)=>{let g=this.days[d],x=g==="wild"?.7:g?.kind!==void 0?this.sets[`${g.kind}${g.size}`].top:.08;a.position.set(u.x,u.y,u.z),a.rotation.y=Math.PI-u.a,a.updateMatrix(),o.copy(a.matrix).invert(),c.copy(s.ray).applyMatrix4(o);let m=x>.1?.42:.5;if(r.min.set(-u.width*m,0,-Ln*m),r.max.set(u.width*m,x,Ln*m),c.intersectBox(r,l)){let p=l.distanceTo(c.origin);p<f&&(f=p,h=d)}}),h}resize(t=innerWidth,e=innerHeight,n){this.w=t,this.h=e;let s=n??Math.min(devicePixelRatio,this.level===1?1.75:1.5)*(this.soft||1);this.r.setPixelRatio(s),this.r.setSize(t,e,!n),this.level>1&&this.post.size(t*s,e*s),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}blades(){if(!this.tufts){let u=new Mn(71);for(let g=0;g<4;g++)u.tuft((g-1.5)*.009,(g%2-.5)*.012,.0075+g%3*.0015,["#66803a","#728a3e","#5b7534"][g%3]);let d=u.done().leaf;this.tufts=new Ii(d,this.m.leaf,5200),this.tufts.frustumCulled=!1,this.tufts.receiveShadow=!0,this.scene.add(this.tufts)}let t=.3,e=Math.round(this.bike.x/t),n=Math.round(this.bike.z/t),s=this.bike.eye,r=Math.round(Math.atan2(this.bike.look.x-s.x,s.z-this.bike.look.z)*4)/4,o=e+","+n+","+r;if(o===this.bladeKey)return;(!this.bladeKey||this.patches.size>900)&&(this.patches=new Map),this.bladeKey=o;let a=new be,l=Math.sin(r),c=-Math.cos(r),h=this.tufts.instanceMatrix,f=0;for(let u=e-4;u<=e+4;u++)for(let d=n-4;d<=n+4;d++){let g=u*t-s.x,x=d*t-s.z,m=g*l+x*c,p=Math.abs(g*c-x*l);if(m<-.35||p>m*1.6+.75)continue;let M=u*1e3+d,y=this.patches.get(M);if(!y){let L=Ui((u+400)*1009+(d+400)|0),T=[];for(let A=0;A<62;A++){let w=(u+L()-.5)*t,b=(d+L()-.5)*t,_=.6+L()*.8,R=L()*6.28,N=Math.hypot(w,b),D=Math.atan2(w,-b),O=this.lawn(w,b,N,D);O!==null&&(a.position.set(w,O-.001,b),a.rotation.y=R,a.scale.set(_,_,_),a.updateMatrix(),T.push(...a.matrix.elements))}this.patches.set(M,y=new Float32Array(T))}let v=Math.min(y.length,(5200-f)*16);h.array.set(y.subarray(0,v),f*16),f+=v/16}this.tufts.count=f,h.clearUpdateRanges(),h.addUpdateRange(0,f*16),h.needsUpdate=!0}lawn(t,e,n,s){if(n<4.1||n>Te(s)-.02)return null;let r=s-Math.round(s/Zt)*Zt;if(Math.abs(n*Math.sin(r))<.215||Ne.some(l=>Math.abs(n-l)<.215)||Math.abs(n-Te(s)+.33)<.08)return null;this.cells??=le.reduce((l,c)=>{let h=`${c.m},${c.ring}`;return(l[h]??=[]).push(c),l},{});let a=Math.floor((s+On)%On/Zt)%12;for(let l=0;l<8;l++)for(let c of this.cells[`${a},${l}`]||[]){if(Math.abs(n-c.r)>Ln/2)break;if(Math.abs(s-c.a+(s<0?On:0))<c.half){let h=this.days[c.day];return!h||h==="meadow"?c.y:null}}return ii(n,s)}ride(t,e=0,n){this.riding=t,t?(this.bike.start(e,n),this.bladeKey=""):(this.bike.stop(),this.cam.fov=26),this.tufts&&(this.tufts.visible=t);for(let s of this.labels)s.visible=!1;this.mark.visible=!t&&this.today>=0,this.sunKey="",this.dirty=!0}watch(t){if(this.pinned||document.hidden||(this.seen=(this.seen||0)+1,this.spent=(this.spent||0)+t,this.seen<50))return;let e=this.spent/this.seen*1e3;this.seen=this.spent=0,this.warm=(this.warm||0)+1,!(this.warm<2)&&e>27&&(this.level===3?this.quality(2):this.soft?this.level===2&&this.quality(1):(this.soft=.75,this.resize()))}frame(t,e=t){let n=!this.riding&&!this.quick&&!this.dirty&&!this.puffs.length&&["a","el","d","x","y","z","ox","oy","sun"].every(a=>Math.abs(this.goal[a]-this.view[a])<.002);if(n&&!this.pinned&&(this.odd=!this.odd)){this.owed=t;return}t+=this.owed||0,this.owed=0,this.t+=t,n||this.watch(e);let s=this.view,r=this.goal,o=1-Math.exp(-t*this.pace);for(let a in s)s[a]+=(r[a]-s[a])*(a==="sun"?1-Math.exp(-t*1.6):o);this.riding&&(this.bike.step(t),this.blades()),this.render()}render(){let t=this.view,e=this.m.u,n=this.cam;if(!this.riding){let u=Math.cos(t.el);n.position.set(t.x+t.d*u*Math.sin(t.a),Math.max(.12,t.y+t.d*Math.sin(t.el)),t.z-t.d*u*Math.cos(t.a)),n.lookAt(t.x,t.y,t.z),n.near=Math.max(.05,t.d*.12),n.far=4e3,t.ox||t.oy?n.setViewOffset(this.w,this.h,t.ox*this.w,t.oy*this.h,this.w,this.h):n.clearViewOffset(),n.updateProjectionMatrix()}let s=this.riding?.0085:.0022;e.uHaze.value=s,this.fog.density=s;let r=this.riding?4.2:mn(t.d*.3,3,16.2),o=this.riding?this.rideSun??=t.sun:(this.rideSun=void 0,t.sun),a=this.riding?Math.round(this.bike.x/.7)*.7:t.x*mn(1.4-r/16.2),l=this.riding?Math.round(this.bike.z/.7)*.7:t.z*mn(1.4-r/16.2),c=Math.cos(this.sunEl),h=[r,o,this.sunEl,a,l].map(u=>u.toFixed(3)).join();if(h!==this.sunKey){this.sunKey=h;let u=e.uSunDir.value.set(c*Math.sin(o),Math.sin(this.sunEl),-c*Math.cos(o));e.uSunAz.value=o,this.sun.target.position.set(a,.5,l),this.sun.position.copy(this.sun.target.position).addScaledVector(u,40);let d=this.sun.shadow.camera;d.left=d.bottom=-r,d.right=d.top=r,d.near=5,d.far=80,d.updateProjectionMatrix(),this.sun.shadow.normalBias=r*.0011+.002,this.r.shadowMap.needsUpdate=!0,Math.abs(da(o,this.envAz??9)-(this.envAz??9))>(this.quick?.9:.25)&&(this.envAz=o,this.bounce(),this.trace.stale=!0)}if(this.place(),e.uT.value=this.t,this.numU.uA.value=Math.PI+t.a,!this.riding)for(let u of this.labels)u.visible=u.userData.front===Math.cos(u.userData.mid-t.a)>0;this.beamA+=(da(this.beamGoal,this.beamA)-this.beamA)*.06,this.beam.rotation.set(.17,Math.PI-this.beamA,0),this.beam.visible=this.beamOn!==!1&&this.lit.value>.05;for(let u of this.boats){let d=u.a+this.t*u.v;u.g.position.set(u.r*Math.sin(d),.004+.008*Math.sin(this.t*1.1+u.r),-u.r*Math.cos(d)),u.g.rotation.set(.02*Math.sin(this.t*.9+u.a),Math.PI/2-d+(u.v<0?Math.PI:0),.07+.03*Math.sin(this.t*.8+u.r))}this.mark.visible&&(this.pin.position.y=.62+.05*Math.sin(this.t*2.2),this.pin.visible=!this.days[this.today]);let f=this.eye;f.look(n,this.h),f.shade=this.r.shadowMap.needsUpdate,f.sun(e.uSunDir.value,this.sun.target.position,r);for(let u of this.herds)u.cull(f);this.r.info.reset(),this.level>1?this.post.render(this.scene,n):this.r.render(this.scene,n),this.trace.step()}still2d(t,e,n={}){let s={...this.view},r=this.w,o=this.h,a=this.mark.visible;this.resize(t,e,1),this.mark.visible=!1,Object.assign(this.view,{ox:0,oy:0,x:0,y:-.8,z:0,el:.62},n),this.view.d=n.d??this.fit(.98),this.render();let l=document.createElement("canvas");return l.width=t,l.height=e,l.getContext("2d").drawImage(this.canvas,0,0),this.view=s,this.mark.visible=a,this.resize(r,o),this.render(),l}portraits(t=170){let e=[],n=new Gs,s=new Be(20,1,.1,50);n.background=new Dt("#c9d8c0"),n.environment=this.env.texture;let r=this.m.u,o=new Ur("#fff1de",3.4);o.position.set(-3,4.4,4),n.add(o);let a=r.uLit.value,l=r.uDay.value,c=this.r.toneMappingExposure,h=Math.min(t,this.canvas.width,this.canvas.height),f=this.r.getPixelRatio(),u=this.hour;a>.1&&this.setHour(11),n.environment=this.env.texture,r.uLit.value=0,r.uDay.value=1,this.r.toneMappingExposure=1;let d=r.uRays.value;r.uRays.value=0,this.trace.point(!1),this.r.setScissorTest(!0),this.r.setViewport(0,0,h/f,h/f),this.r.setScissor(0,0,h/f,h/f);for(let g=0;g<6;g++)for(let x=1;x<=3;x++){let m=this.sets[`${g}${x}`],p=m.meshes.map(v=>{let L=new Ii(v.geometry,v.material,1);return L.setMatrixAt(0,new Qt),v.material===this.mat&&L.setColorAt(0,new Dt(Gc[g][0])),n.add(L),L}),M=Math.max(.35,m.top);s.position.set(-2.4,1.5+M*.5,3.5).multiplyScalar(.72+M*.4),s.lookAt(0,M*.44,0),this.r.render(n,s);let y=document.createElement("canvas");y.width=y.height=h,y.getContext("2d").drawImage(this.canvas,0,this.canvas.height-h,h,h,0,0,h,h),e.push(y),p.forEach(v=>{n.remove(v),v.dispose()})}return this.r.setScissorTest(!1),this.r.setViewport(0,0,this.w,this.h),r.uLit.value=a,r.uDay.value=l,this.r.toneMappingExposure=c,r.uRays.value=d,this.trace.point(!0),a>.1&&this.setHour(u),this.render(),e}};function wf(i=8){let t=Ui(i),e=[],n=[[40,45],[96,112],[205,210],[283,296]];for(let{day:s}of le){let r=os(s).getUTCDay(),o=r===0||r===6,a=n.some(([d,g])=>s>=d&&s<=g);if(t()<(a?.82:.13)){e.push("wild");continue}let l=o?[1.2,.8,1,2,3.4,2.4]:[4,3,1.4,1.5,1,.7],c=t()*l.reduce((d,g)=>d+g),h=0;for(;(c-=l[h])>0;)h++;let f=t(),u=s/365*.14;e.push({kind:h,size:f<.4-u?1:f<.8-u?2:3})}return e}var Xc=new TextEncoder,n_=new TextDecoder,qc=i=>btoa(String.fromCharCode(...new Uint8Array(i))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Tf=i=>Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),Af=()=>qc(crypto.getRandomValues(new Uint8Array(16))),Rf=i=>/^[\w-]{22}$/.test(i||"");async function Yc(i){let t=await crypto.subtle.importKey("raw",Tf(i),"HKDF",!1,["deriveBits","deriveKey"]),e=r=>({name:"HKDF",hash:"SHA-256",salt:Xc.encode("island-365"),info:Xc.encode(r)}),n=qc(await crypto.subtle.deriveBits(e("auth"),t,256)),s=await crypto.subtle.deriveKey(e("lines"),t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"]);return{secret:i,token:n,async seal(r){let o=crypto.getRandomValues(new Uint8Array(12)),a=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:o},s,Xc.encode(r))),l=new Uint8Array(12+a.length);return l.set(o),l.set(a,12),qc(l)},async open(r){try{let o=Tf(r);return n_.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:o.slice(0,12)},s,o.slice(12)))}catch{return""}}}}var as=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(as||{}),i_=[0,1],If=[1,0],Pf=[2,3],Lf=[3,2],s_={L:i_,M:If,Q:Pf,H:Lf},r_=/^\d*$/,o_=/^[A-Z0-9 $%*+./:-]*$/,$c="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",jc=1,Qc=40,Cf=3,a_=3,ma=40,l_=10,Df=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Uf=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Zc=class{constructor(t,e,n,s){if(this.version=t,this.ecc=e,t<jc||t>Qc)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let a=0;a<this.size;a++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let o=this.addEccAndInterleave(n);if(this.drawCodewords(o),s===-1){let a=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<a&&(s=l,a=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}size;mask;modules=[];types=[];getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,as.Timing),this.setFunctionModule(n,6,n%2===0,as.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,oi(s,r));this.setFunctionModule(8,7,oi(s,6)),this.setFunctionModule(8,8,oi(s,7)),this.setFunctionModule(7,8,oi(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,oi(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,oi(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,oi(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=oi(e,n),r=this.size-11+n%3,o=Math.floor(n/3);this.setFunctionModule(r,o,s),this.setFunctionModule(o,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),o=t+s,a=e+n;o>=0&&o<this.size&&a>=0&&a<this.size&&this.setFunctionModule(o,a,r!==2&&r!==4,as.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,as.Alignment)}setFunctionModule(t,e,n,s=as.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==ga(e,n))throw new RangeError("Invalid argument");let s=Uf[n[0]][e],r=Df[n[0]][e],o=Math.floor(Jc(e)/8),a=s-o%s,l=Math.floor(o/s),c=[],h=x_(r);for(let u=0,d=0;u<s;u++){let g=t.slice(d,d+l-r+(u<a?0:1));d+=g.length;let x=v_(g,h);u<a&&g.push(0),c.push(g.concat(x))}let f=[];for(let u=0;u<c[0].length;u++)c.forEach((d,g)=>{(u!==l-r||g>=a)&&f.push(d[u])});return f}drawCodewords(t){if(t.length!==Math.floor(Jc(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let o=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][o]&&e<t.length*8&&(this.modules[l][o]=oi(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===o?(a++,a===5?t+=Cf:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*ma),o=this.modules[r][c],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*ma}for(let r=0;r<this.size;r++){let o=!1,a=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===o?(a++,a===5?t+=Cf:a>5&&t++):(this.finderPenaltyAddHistory(a,l),o||(t+=this.finderPenaltyCountPatterns(l)*ma),o=this.modules[c][r],a=1);t+=this.finderPenaltyTerminateAndCount(o,a,l)*ma}for(let r=0;r<this.size-1;r++)for(let o=0;o<this.size-1;o++){let a=this.modules[r][o];a===this.modules[r][o+1]&&a===this.modules[r+1][o]&&a===this.modules[r+1][o+1]&&(t+=a_)}let e=0;for(let r of this.modules)e=r.reduce((o,a)=>o+(a?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*l_,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function ai(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function oi(i,t){return(i>>>t&1)!==0}var zr=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},c_=[1,10,12,14],h_=[2,9,11,13],u_=[4,8,16,16];function Nf(i,t){return i[Math.floor((t+7)/17)+1]}function Of(i){let t=[];for(let e of i)ai(e,8,t);return new zr(u_,i.length,t)}function f_(i){if(!Ff(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);ai(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new zr(c_,i.length,t)}function d_(i){if(!Bf(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=$c.indexOf(i.charAt(e))*45;n+=$c.indexOf(i.charAt(e+1)),ai(n,11,t)}return e<i.length&&ai($c.indexOf(i.charAt(e)),6,t),new zr(h_,i.length,t)}function p_(i){return i===""?[]:Ff(i)?[f_(i)]:Bf(i)?[d_(i)]:[Of(g_(i))]}function Ff(i){return r_.test(i)}function Bf(i){return o_.test(i)}function m_(i,t){let e=0;for(let n of i){let s=Nf(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function g_(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function Jc(i){if(i<jc||i>Qc)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function ga(i,t){return Math.floor(Jc(i)/8)-Df[t[0]][i]*Uf[t[0]][i]}function x_(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=Kc(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=Kc(e,2)}return t}function v_(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,o)=>e[o]^=Kc(r,s))}return e}function Kc(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function __(i,t,e=1,n=40,s=-1,r=!0){if(!(jc<=e&&e<=n&&n<=Qc)||s<-1||s>7)throw new RangeError("Invalid value");let o,a;for(o=e;;o++){let f=ga(o,t)*8,u=m_(i,o);if(u<=f){a=u;break}if(o>=n)throw new RangeError("Data too long")}for(let f of[If,Pf,Lf])r&&a<=ga(o,f)*8&&(t=f);let l=[];for(let f of i){ai(f.mode[0],4,l),ai(f.numChars,Nf(f.mode,o),l);for(let u of f.getData())l.push(u)}let c=ga(o,t)*8;ai(0,Math.min(4,c-l.length),l),ai(0,(8-l.length%8)%8,l);for(let f=236;l.length<c;f^=253)ai(f,8,l);let h=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((f,u)=>h[u>>>3]|=f<<7-(u&7)),new Zc(o,t,h,s)}function zf(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:o=-1,border:a=1}=t||{},l=typeof i=="string"?p_(i):Array.isArray(i)?[Of(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=__(l,s_[e],s,r,o,n),h=y_({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},a);return t?.invert&&(h.data=h.data.map(f=>f.map(u=>!u))),t?.onEncoded?.(h),h}function y_(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let o=0;o<t;o++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},o=>!1)),i.data.push(Array.from({length:n},o=>!1));let s=as.Border;i.types.forEach(r=>{for(let o=0;o<t;o++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},o=>s)),i.types.push(Array.from({length:n},o=>s));return i}var V=i=>document.getElementById(i),ir=new URLSearchParams(location.search),ar=matchMedia("(prefers-reduced-motion: reduce)").matches,Wf=["Small","Good","Big"],M_=["building","study","earning","active","people","rest"],th=Math.PI*2,tn=(i,t={},...e)=>{let n=Object.assign(document.createElement(i),t);return n.append(...e),n},li={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{return t===null?localStorage.removeItem(i):localStorage.setItem(i,t),!0}catch{return!1}}},eh=ir.get("now")&&Date.parse(ir.get("now")),b_=performance.now(),_a=()=>new Date(eh?eh+performance.now()-b_:Date.now()),ve=()=>{let i=_a();return Math.round((Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())-Bc)/864e5)},sr=()=>ir.has("hour")?+ir.get("hour"):_a().getHours()+_a().getMinutes()/60,nh=i=>os(i).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),it,re="hero",ee=null,ci=null,Fn=-1,Ge=null,kf=ve(),xa=null,Qe=null,hi=wf(),rh=()=>innerWidth<=760,kr=()=>re==="own",Hr=()=>Math.min(364,ve());async function Vr(i,t,e){let n={};ci&&(n.authorization="Bearer "+ci.token),e&&(n["content-type"]="application/json"),eh&&(n["x-now"]=_a().toISOString());let s=await fetch("/api/"+t,{method:i,headers:n,body:e&&JSON.stringify(e)}),r=await s.json().catch(()=>({}));if(!s.ok)throw Object.assign(new Error(r.error||"server"),{status:s.status});return r}var oh=(i,t)=>i.message==="slow"?"Your network is very busy right now. Try again in a minute.":t,Hf,Fi=i=>{V("toast").textContent=i,V("toast").hidden=!1,clearTimeout(Hf),Hf=setTimeout(()=>V("toast").hidden=!0,3200)};async function Xf(i,t){try{await navigator.clipboard.writeText(i),Fi(t)}catch{prompt("Copy this link:",i)}}var ah=(i=ee)=>le.map((t,e)=>i.days[e]?{kind:i.days[e].kind,size:i.days[e].size}:e<i.start?"meadow":e<ve()-2?"wild":null),qf=i=>kr()&&i>=ee.start&&i<=ve()&&i>=ve()-2&&i<365;function ls(){let i=rh(),t=!V("check").hidden||!V("sheet").hidden;re==="hero"?it.shift(i?0:-.2,i?-.05:0):t?it.shift(i?0:.13,i?V("check").hidden?.27:.345:0):V("sign").hidden?it.shift(0,0):it.shift(0,i?.12:.1)}function Bn(){it.whole(ve()<0?.26:le[Math.max(0,Hr())].a+.3),ls()}function Bi(i=!1){if(!ee||Ge||zn)return;let t=ve(),e=ah();it.show(e,{grow:i,stagger:.05});let n=e.filter(a=>a?.kind!==void 0).length,s=e.filter(a=>a==="wild").length,r=re==="view"?ee.name?`${ee.name}\u2019s island`:"An island":"";V("day").textContent=t<0?"Day 0 of 365":t>364?"2027, complete":`Day ${t+1} of 365`,V("tally").textContent=[r,t<0?`First plot opens in ${-t} ${t===-1?"day":"days"}`:`${n} built${s?`, ${s} wild`:""}`].filter(Boolean).join(" \xB7 "),it.setToday(kr()&&t<365&&t>=0?t:-1),kr()||it.point(Math.max(0,Hr()));let o=V("build");o.hidden=!1,re==="view"?o.textContent=li.get("key")?"My island":"Start my island":t<0||t>364?o.hidden=!0:o.textContent=ee.days[t]?"Change today":"Build today",V("ride").hidden=!1,V("replay").hidden=n<2,V("share").hidden=!1,V("menu").hidden=re==="view"}function va(i){re=i,document.body.classList.toggle("live",i!=="hero"),document.body.classList.toggle("own",i==="own"),V("hero").hidden=i!=="hero",V("top").hidden=V("bar").hidden=i==="hero",V("tag").hidden=i!=="hero",V("tag").textContent="Simulated year",ui(),ls()}function ui(){V("sign").hidden=V("sheet").hidden=!0,V("check").hidden||fh(),Fn=-1,V("bar").hidden=re==="hero"}function lh(i,{from:t=0,to:e=364,secs:n,lines:s={},sweep:r=!1,done:o}){ui();let a=Array(365).fill(null);for(let l=0;l<t;l++)a[l]=i[l];it.setToday(-1),it.show(a),it.quick=!0,Ge={list:i,from:t,to:e,secs:n,lines:s,sweep:r,done:o,shown:a,at:t-1,t:-.6,said:-9},V("bar").hidden=!0,re!=="hero"&&(V("tag").textContent="Tap to stop",V("tag").hidden=!1)}function Yf(i){let t=Ge;t.t+=i;let e=Math.min(1,Math.max(0,t.t/t.secs)),n=t.t<0?t.from-1:Math.min(t.to,t.from+Math.floor(e*(t.to-t.from+1)));if(n>t.at){for(let r=t.at+1;r<=n;r++)t.shown[r]=t.list[r];it.show(t.shown,{grow:!0}),it.point(n),re!=="hero"&&(V("day").textContent=`Day ${n+1} of 365`,V("tally").textContent=nh(n));for(let r=n;r>t.at;r--)if(t.lines[r]&&t.t-t.said>1.7){let o=V("caption");o.children[0].textContent=nh(r),o.children[1].textContent=t.lines[r],o.hidden=!1,t.said=t.t;break}t.at=n}let s=t.from+e*(t.to-t.from);it.go({a:s/365*th+.45,d:it.fit(ya()),el:it.tilt()},1.6),t.sweep&&it.setHour(7.5+13.5*e**1.4),t.t>t.secs+1.6&&re!=="film"&&ch()}function ch(){let i=Ge;i&&(Ge=null,it.quick=!1,it.bounce(),V("caption").hidden=!0,it.setHour(i.sweep?21:sr()),re!=="hero"&&(V("tag").hidden=!0,V("bar").hidden=!1,Bi(),Bn()),i.done?.())}var ya=()=>re==="hero"&&!rh()?1.17:1,$f=()=>{it.whole(.4,{d:it.fit(ya())}),ar&&(it.setHour(17.4),it.show(hi)),lh(hi,{secs:15,sweep:!0})};function Zf(){let i={};for(let e in ee.days)ee.days[e].line&&(i[e]=ee.days[e].line);let t=Hr()-ee.start+1;lh(ah(),{from:ee.start,to:Hr(),secs:Math.min(60,Math.max(4,t*.45)),lines:i})}var hh=(i,t,e=ve())=>t?.kind!==void 0?`${Wf[t.size-1]} ${M_[t.kind]} day.`:t==="wild"?"Nothing was built, so trees grew.":t==="meadow"?"Before this island began.":i>e?`Opens in ${i-e} ${i-e===1?"day":"days"}.`:"Still open to build on.",Wr=new Set,zn=!1,ih="",Ce=null,S_=matchMedia("(pointer: coarse)").matches;function E_(){if(Ge){let t=Ge;Ge=null,it.quick=!1,V("caption").hidden=!0,t.done?.()}ui(),zn=!0,ih="",Wr.clear(),Ce=null;for(let t of["hero","top","bar","tag"])V(t).hidden=!0;V("hud").hidden=!1,V("near").hidden=!0,re==="hero"&&(it.show(hi),it.setHour(16.6));let i=re==="hero"?74:Math.max(0,Hr());it.goal.sun=it.view.sun=le[i].a+2.2,it.ride(!0,le[i].m*Math.PI/6),it.bike.first=!1,uh(!1),V("help").textContent=S_?"Hold anywhere to pedal, slide to steer, pull down to brake":"Arrow keys to ride, Shift to sprint, V to switch view, Esc to leave",V("help").classList.remove("gone"),setTimeout(()=>V("help").classList.add("gone"),9e3)}function Jf(){zn&&(zn=!1,V("hud").hidden=!0,it.ride(!1),it.setHour(re==="hero"?17.4:sr()),re==="hero"?(V("hero").hidden=V("tag").hidden=!1,it.whole(.5,{d:it.fit(ya())}),ls()):(V("top").hidden=V("bar").hidden=!1,Bi(),Bn()),Object.assign(it.view,it.goal))}function uh(i){V("auto").setAttribute("aria-pressed",i),V("auto").textContent=i?"I\u2019ll ride":"Ride for me",i?it.bike.tour((Math.atan2(it.bike.x,-it.bike.z)+th)%th):it.bike.route=null}function w_(){let i=(...a)=>a.some(l=>Wr.has(l)),t=it.bike.in;if(t.go=(i("ArrowUp","KeyW")?1:0)-(i("ArrowDown","KeyS","Space")?1:0),t.turn=(i("ArrowRight","KeyD")?1:0)-(i("ArrowLeft","KeyA")?1:0),t.fast=i("ShiftLeft","ShiftRight"),Ce){let a=Math.max(-1,Math.min(1,Ce.dx/48)),l=Ce.dy/48;t.turn=Math.abs(a)<.12?0:a*Math.abs(a)**.4,t.go=l>.6?-1:1,t.fast=l<-1.6}(t.go||t.turn)&&it.bike.route&&uh(!1);let e=it.bike.place(),n=it.bike.nearest??0,s=it.bike.near()[1]<1.02,r=e+(s?n:"");if(r===ih||(ih=r,V("street2").textContent=e,V("near").hidden=!s,!s))return;let o=re==="hero"?hi[n]:it.days[n];V("nearWhat").textContent=`${nh(n)}. ${re==="hero"&&o==="wild"?"Nothing was built, so trees grew.":hh(n,o)}`,V("nearLine").textContent=re==="hero"?"":ee.days[n]?.line||""}addEventListener("keydown",i=>{if(zn){if(i.code==="Escape")return i.stopImmediatePropagation(),Jf();if(i.code==="KeyV"&&(it.bike.first=!it.bike.first),/^(Arrow|Key[WASD]|Space|Shift)/.test(i.code)){if(i.target.tagName==="BUTTON"&&i.code==="Space")return;Wr.add(i.code),i.preventDefault(),i.stopImmediatePropagation()}}},!0);addEventListener("keyup",i=>Wr.delete(i.code));addEventListener("blur",()=>{Wr.clear(),Ce=null});V("sea").addEventListener("pointerdown",i=>{if(!zn||Ce)return;V("sea").setPointerCapture(i.pointerId),Ce={id:i.pointerId,x:i.clientX,y:i.clientY,dx:0,dy:0};let t=V("stick");t.hidden=!1,t.style.left=i.clientX+"px",t.style.top=i.clientY+"px",t.style.setProperty("--x","0px"),t.style.setProperty("--y","0px")});V("sea").addEventListener("pointermove",i=>{if(!Ce||i.pointerId!==Ce.id)return;Ce.dx=i.clientX-Ce.x,Ce.dy=i.clientY-Ce.y;let t=Math.min(1,42/(Math.hypot(Ce.dx,Ce.dy)||1));V("stick").style.setProperty("--x",Ce.dx*t+"px"),V("stick").style.setProperty("--y",Ce.dy*t+"px")});for(let i of["pointerup","pointercancel"])V("sea").addEventListener(i,t=>{Ce&&t.pointerId===Ce.id&&(Ce=null,V("stick").hidden=!0)});V("ride").onclick=V("tryRide").onclick=E_;V("leave").onclick=Jf;V("auto").onclick=()=>{uh(V("auto").getAttribute("aria-pressed")!=="true"),V("auto").blur()};V("eyes").onclick=()=>{it.bike.first=!it.bike.first,V("eyes").blur()};function rr(i,t=!0){if(Ge||zn||i<0)return;V("check").hidden||fh(),V("sheet").hidden=!0,Fn=i;let e=le[i],n=re==="hero"?hi[i]:ah()[i],s=re==="hero"?null:ee.days[i],r=ve();V("no").textContent=e.d,V("street").textContent=Pi[e.m]+" Avenue";let o=os(i).toLocaleDateString("en-GB",{weekday:"long",timeZone:"UTC"});if(V("what").textContent=`${o}. ${hh(i,n)}`,V("line").textContent=s?.line||"",V("edit").hidden=!qf(i),V("edit").textContent=s?"Change this day":"Build this day",V("prev").disabled=i===0,V("next").disabled=i===364,V("sign").hidden=!1,re==="hero")return V("sign").hidden=!0;t&&it.focus(i),ls()}function Ma(i){ui(),V("bar").hidden=!0;let t=[ve(),ve()-1,ve()-2].filter(qf),e=ee.days[i];Qe={day:i,kind:e?.kind??null,size:e?.size??2};let n=o=>o===ve()?"Today":o===ve()-1?"Yesterday":os(o).toLocaleDateString("en-GB",{weekday:"long",timeZone:"UTC"});xa||(xa=it.portraits());let s=(o,a,l,c,h)=>{let f=tn("input",{type:"radio",name:o,value:a,checked:l,required:o==="kind"});return tn("label",{},f,...h?[h]:[],h?tn("span",{textContent:c}):c)};V("which").hidden=t.length<2,V("which").replaceChildren(V("which").firstElementChild,...t.map(o=>s("day",o,o===i,n(o)+(ee.days[o]?" \u2713":"")))),V("kindsLegend").textContent=i===ve()?"What was today mostly about?":`What was ${n(i)} mostly about?`;let r=(o,a)=>{let l=xa[o*3+a-1],c=tn("canvas",{width:l.width,height:l.height});return c.getContext("2d").drawImage(l,0,0),c};V("kinds").replaceChildren(V("kindsLegend"),...gf.map((o,a)=>s("kind",a,a===Qe.kind,o,r(a,Qe.size)))),V("sizes").replaceChildren(V("sizes").firstElementChild,...Wf.map((o,a)=>s("size",a+1,a+1===Qe.size,o))),V("words").value=e?.line||"",V("hide").checked=!!e?.hidden,V("hideBox").hidden=!ee.open,V("checkErr").hidden=!0,V("save").disabled=!1,V("wordsNote").textContent=ee.open?"Everyone can read this unless you keep it private.":"Encrypted in your browser. Only your private link can read it.",V("save").textContent=e?"Save changes":"Build it",V("check").hidden=!1,it.focus(i,rh()?{el:.62,d:44}:{el:.5}),ls()}function fh(i){V("check").hidden=!0,V("bar").hidden=!1,i||(Qe=null,Bi())}V("check").addEventListener("change",i=>{let{name:t,value:e}=i.target;if(t==="day")return Ma(+e);t!=="kind"&&t!=="size"||(Qe[t]=+e,t==="size"&&V("kinds").querySelectorAll("canvas").forEach((n,s)=>n.getContext("2d").drawImage(xa[s*3+Qe.size-1],0,0)),Qe.kind!==null&&it.one(Qe.day,{kind:Qe.kind,size:Qe.size}))});V("check").addEventListener("submit",async i=>{if(i.preventDefault(),!Qe||Qe.kind===null)return;let{day:t,kind:e,size:n}=Qe,s=V("words").value.trim().replace(/\s+/g," "),r=!!ee.open&&V("hide").checked;V("save").disabled=!0,V("checkErr").hidden=!0;try{let o=ee.open&&!r;await Vr("PUT","day",{day:t,kind:e,size:n,sealed:s&&!o?await ci.seal(s):null,line:s&&o?s:null});let a=!Object.keys(ee.days).length;ee.days[t]={kind:e,size:n,line:s,hidden:r},Qe=null,fh(!0),Bi(),rr(t,!1),it.focus(t),Fi(a?"Your first building is up.":`${le[t].d} ${Pi[le[t].m]} is built.`)}catch(o){V("save").disabled=!1,V("checkErr").hidden=!1,V("checkErr").textContent=o.message==="locked"?"That day is locked now. You can build up to two days back.":oh(o,"That didn\u2019t save. Check your connection and try again.")}});function Xr(i,...t){ui(),V("bar").hidden=!0,V("sheetT").textContent=i,V("sheetB").replaceChildren(...t),V("sheet").hidden=!1,V("sheet").scrollTop=0,V("sheetT").focus(),ls()}var Gr=(i,t="")=>tn("p",{textContent:i,className:t}),on=(i,t,e="plain")=>tn("button",{type:"button",textContent:i,className:e,onclick:t}),or=(...i)=>tn("div",{className:"stack"},...i),dh=()=>`${location.origin}/#k=${ci.secret}`,sh=()=>Xf(dh(),"Private link copied. Keep it somewhere safe."),T_=()=>!!navigator.share&&matchMedia("(pointer: coarse)").matches,A_=()=>navigator.share({title:"My private 365 link",url:dh()}).catch(i=>{i.name!=="AbortError"&&sh()}),ph=i=>T_()?[on("Send my private link to myself",A_,i),on("Copy my private link",sh)]:[on("Copy my private link",sh,i)];function Kf(i){let{data:t,size:e}=zf(dh(),{ecc:"M",border:4}),n=tn("canvas",{className:"qr",width:e*8,height:e*8}),s=n.getContext("2d");n.setAttribute("role","img"),n.setAttribute("aria-label","QR code of your private link"),s.fillStyle="#fff",s.fillRect(0,0,n.width,n.height),s.fillStyle="#142a52",t.forEach((r,o)=>r.forEach((a,l)=>a&&s.fillRect(l*8,o*8,8,8))),Xr("Open on another device",Gr("Scan this with the other device\u2019s camera. It opens this same island there."),n,Gr("Keep it to yourself. Anyone who scans it can change or delete your island.","soft"),or(...ph("plain"),on("Back",i)))}function jf(){let i=os(Math.max(0,ve())),t=i.toISOString().slice(0,10).replace(/-/g,""),e=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//365//island//EN","BEGIN:VEVENT",`UID:365-${ee.id}@island`,`DTSTAMP:${t}T000000Z`,`DTSTART:${t}T210000`,`DTEND:${t}T210500`,"RRULE:FREQ=DAILY;UNTIL=20271231T235959","SUMMARY:Build today on 365",`DESCRIPTION:${location.origin}`,`URL:${location.origin}`,"BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Build today on 365","TRIGGER:PT0M","END:VALARM","END:VEVENT","END:VCALENDAR"].join(`\r
`);Qf(new Blob([e],{type:"text/calendar"}),"365-reminder.ics"),Fi("Open the file to add a 9 PM reminder to your calendar.")}function Qf(i,t){let e=URL.createObjectURL(i),n=tn("a",{href:e,download:t});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),4e3)}function td(){let i=ve()>=0;Xr("Your island is ready",Gr("This private link is the only way back in. There\u2019s no account or password, so save it before you do anything else."),or(...ph("gold"),on("Open on another device",()=>Kf(td)),on("Add a 9 PM reminder",jf),on(i?"Build today":"Look around",()=>i?Ma(ve()):(ui(),Bn()))))}async function R_(){let i=ve(),t=tn("img",{alt:"Your island as a picture"}),e=kr(),n=e?`${location.origin}/${ee.slug||"i/"+ee.id}`:location.origin+location.pathname;Xr(e?"Share your island":"Share this island",t,Gr(e?ee.open?"Anyone with the link sees your buildings and every line you haven\u2019t kept private.":"Anyone with the link sees your buildings. Your lines stay private.":"Anyone with the link can visit.")),await document.fonts.load('600 90px "Barlow Condensed"');let s=it.still2d(1600,1200,{a:it.goal.a}),r=s.getContext("2d");r.fillStyle="#fff",r.shadowColor="rgba(4,30,50,.5)",r.shadowBlur=18,r.textBaseline="top",r.font='600 104px "Barlow Condensed"',r.fillText(V("day").textContent,64,52),r.font="600 40px Barlow",r.fillText(V("tally").textContent,68,166),r.textAlign="right",r.font="600 34px Barlow",r.fillText(location.host,1536,1120);let o=await new Promise(h=>s.toBlob(h,"image/jpeg",.93));t.src=URL.createObjectURL(o);let a=`365-day-${Math.max(0,Math.min(365,i+1))}.jpg`,l=new File([o],a,{type:"image/jpeg"}),c=navigator.canShare?.({files:[l]})&&matchMedia("(pointer: coarse)").matches;V("sheetB").append(or(on(c?"Share picture":"Download picture",()=>c?navigator.share({files:[l]}).catch(()=>{}):Qf(o,a),"gold"),on("Copy link",()=>Xf(n,"Link copied."))))}function ed(){let i=e=>tn("li",{textContent:e}),t=on("Delete my island",async()=>{if(t.dataset.sure!=="1"){t.dataset.sure="1",t.textContent="Delete everything for good?";return}try{await Vr("DELETE","island"),li.set("key",null),location.href="/"}catch(e){Fi(oh(e,"That didn\u2019t work. Check your connection and try again."))}},"plain bad");Xr("How it works",tn("ul",{},i("Each day has one plot. You choose what the day was mostly about and how big it was."),i("You can build today and the two days before it. After that a day locks."),i("Days you miss grow trees. Every month has its own woods."),i("The lighthouse points at today.")),or(on("Replay my year",Zf),on("Open on another device",()=>Kf(ed)),...ph("plain"),on("Add a 9 PM reminder",jf)),tn("hr"),or(t),tn("p",{className:"soft",textContent:"Materials and skies: Poly Haven (CC0).",style:"margin:14px 0 0"}))}async function nd(){let i=V("start");if(li.get("key"))return location.href="/";i.disabled=!0,V("build").disabled=!0;try{let t=await Yc(Af());ci=t;let e=Math.min(364,Math.max(0,ve())),n=await Vr("POST","island",{start:e});li.set("key",t.secret)||Fi("This browser won\u2019t remember you. Copy your private link."),location.pathname!=="/"&&history.replaceState(null,"","/"),ee={id:n.id,start:n.start,open:0,days:{}},Ge=null,it.quick=!1,V("caption").hidden=!0,it.setHour(sr()),va("own");let s=it.days.slice(),r=364,o=()=>{for(let a=0;a<(ar?365:9)&&r>=0;a++,r--)s[r]=null;it.show(s),r>=0?requestAnimationFrame(o):(Bi(),Bn(),td())};o()}catch(t){ci=null,V("startNote").textContent=t.message==="slow"?"Too many new islands from your network. Try again in a minute.":"That didn\u2019t work. Check your connection and try again.",Fi(V("startNote").textContent)}i.disabled=V("build").disabled=!1}async function C_(){if(ir.has("film"))return P_();let i=/^#k=([\w-]{22})$/.exec(location.hash)?.[1],t=li.get("key");i&&((!t||t===i||confirm("Switch this browser to the island in this link? You can return to your current one with its own private link."))&&li.set("key",i),history.replaceState(null,"","/"+location.search));let e=location.pathname.replace(/^\/(i\/)?/,"").replace(/\/$/,"").toLowerCase(),n=li.get("key");if(e)try{let s=await Vr("GET","view/"+encodeURIComponent(e));ee={...s,days:Object.fromEntries(s.days.map(r=>[r.day,r]))},va("view"),it.setHour(sr()),Bi(!0),Bn(),document.title=`${s.name?s.name+"\u2019s island":"An island"} on 365`;return}catch(s){if(s.status===404||s.status===400)Fi("There\u2019s no island at that link.");else return Vf(s);history.replaceState(null,"","/")}if(Rf(n))try{ci=await Yc(n);let s=await Vr("GET","island"),r={};for(let o of s.days)r[o.day]={kind:o.kind,size:o.size,line:o.line||(o.sealed?await ci.open(o.sealed):""),hidden:!!o.sealed};ee={...s,days:r},va("own"),it.setHour(sr()),Bi(!0),Bn();return}catch(s){if(s.status===404)li.set("key",null),ci=null,Fi("That island was deleted, or the link is incomplete.");else return Vf(s)}va("hero"),(!V("toast").hidden||ar)&&(it.setHour(17.4),it.show(hi),it.whole(.5,{d:it.fit(ya())})),I_()}var I_=()=>{ar||$f()};function Vf(i){Xr("Couldn\u2019t reach your island",Gr("Nothing is lost. "+oh(i,"Check your connection and try again.")),or(on("Try again",()=>location.reload(),"gold")))}V("start").onclick=nd;V("watch").onclick=$f;V("replay").onclick=Zf;V("share").onclick=R_;V("menu").onclick=ed;V("build").onclick=()=>kr()?Ma(ve()):li.get("key")?location.href="/":nd();V("edit").onclick=()=>Ma(Fn);V("prev").onclick=()=>rr(Fn-1);V("next").onclick=()=>rr(Fn+1);V("signX").onclick=V("checkX").onclick=V("sheetX").onclick=()=>{ui(),ee&&Bn()};addEventListener("keydown",i=>{i.key==="Escape"&&(Ge&&re!=="hero"?ch():re!=="hero"&&(ui(),Bn())),!V("sign").hidden&&!i.target.closest?.("input,textarea")&&(i.key==="ArrowLeft"&&Fn>0&&rr(Fn-1),i.key==="ArrowRight"&&Fn<364&&rr(Fn+1))});V("sea").classList.add("wait");try{it=await pa.make(V("sea"),{still:ar}),V("load").hidden=!0,V("sea").classList.remove("wait")}catch(i){throw V("load").hidden=!0,console.error(i),document.body.append(tn("p",{textContent:/missing/.test(i.message)?"Part of the island didn\u2019t load. Check your connection and reload.":"365 needs WebGL, which this browser has turned off.",style:"position:fixed;inset:auto 16px 40px;text-align:center"})),i}it.onpick=i=>{if(Ge&&re!=="hero")return ch();if(!(re==="hero"||!V("check").hidden)){if(i<0){V("sign").hidden||(ui(),Bn());return}rr(i)}};document.fonts.load('600 40px "Barlow Condensed"').then(()=>{it.drawNumbers(),it.drawNames()});addEventListener("hashchange",()=>{location.hash.startsWith("#k=")&&location.reload()});addEventListener("resize",()=>{it.resize(),!zn&&(!Ge&&re!=="hero"&&Fn<0&&V("check").hidden?Bn():ls())});var Gf=performance.now();var id=i=>{requestAnimationFrame(id);let t=(i-Gf)/1e3,e=Math.min(.05,t);Gf=i,!window.__hold&&(zn?w_():Ge?Yf(e):re==="hero"&&!ar&&(it.goal.a+=e*.035),it.frame(e,t))};requestAnimationFrame(id);setInterval(()=>{Ge||zn||re==="hero"||!ee||(it.setHour(sr()),ve()!==kf&&(kf=ve(),V("check").hidden&&Bi(!0)))},3e4);function P_(){window.__hold=!0,re="film",document.body.classList.add("live","film"),V("top").hidden=!1,V("day").textContent="Day 0 of 365",V("tally").textContent="One day, one plot of land",it.pinned=!0,it.soft=1;let i=+(ir.get("from")||0),t=!1;it.setHour(7.5),it.whole(.4),Object.assign(it.view,it.goal),lh(hi,{secs:7.6,sweep:!1}),Ge.t=-.7,V("tag").textContent="Simulated year",window.__step=e=>{if(i+=e,i<9)return it.setHour(7.5+9.7*Math.min(1,i/8.6)),Yf(e),it.frame(e);if(!t){t=!0,Ge=null,it.show(hi),it.quick=!1,it.setHour(17.1),it.goal.sun=it.view.sun=5.75,it.rideSun=void 0,it.ride(!0,9*Math.PI/6,5.6),it.bike.tour(9*Math.PI/6),it.beamOn=!1;for(let n=0;n<110;n++)it.bike.step(1/60);V("day").textContent="Then ride through it.",V("tally").textContent="Every building is a day"}it.setHour(17.1+1.5*((i-9)/6)**1.3),i>12.6&&(V("day").textContent="Your 2027 as an island.",V("tally").textContent="island-365.intelligentape.workers.dev"),it.frame(e)}}C_();window.__365={story:hh,isle:it,sim:hi,PLOTS:le,get id(){return ee?.id}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
