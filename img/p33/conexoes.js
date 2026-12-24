(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kl=0,go=1,Ql=2;var ps=1,jl=2,Ni=3,Hn=0,Ce=1,xn=2,ri=0,Ui=1,_o=2,xo=3,vo=4,tc=5;var ai=100,ec=101,nc=102,ic=103,sc=104,rc=200,ac=201,oc=202,lc=203,yo=204,Mo=205,cc=206,hc=207,uc=208,dc=209,fc=210,pc=211,mc=212,gc=213,_c=214,ar=0,or=1,lr=2,wi=3,cr=4,hr=5,ur=6,dr=7,So=0,xc=1,vc=2,vn=0,bo=1,To=2,Ao=3,Eo=4,wo=5,Ro=6,Co=7;var Io=300,In=301,Wn=302,ms=303,gs=304,fr=1e3,fn=1001,pr=1002,ae=1003,Br=1004;var Po=1005;var ye=1006,yc=1007;var oi=1008;var ze=1009,Lo=1010,Do=1011,Fi=1012,zr=1013,an=1014,Ze=1015,on=1016,kr=1017,Vr=1018,li=1020,No=35902,Uo=35899,Fo=1021,Oo=1022,ln=1023,mn=1026,yn=1027,Bo=1028,Gr=1029,Xn=1030,Hr=1031;var Wr=1033,_s=33776,xs=33777,vs=33778,ys=33779,Xr=35840,qr=35841,Yr=35842,Zr=35843,Jr=36196,$r=37492,Kr=37496,Qr=37488,jr=37489,Ms=37490,ta=37491,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,aa=37813,oa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,ma=36492,ga=36494,_a=36495,xa=36283,va=36284,Ss=36285,ya=36286;var Ji=2300,mr=2301,sr=2302,lo=2303,co=2400,ho=2401,uo=2402;var Mc=3200;var zo=0,Sc=1,Pn="",De="srgb",$i="srgb-linear",Ki="linear",Zt="srgb";var rr=7680;var bc=519,Tc=512,Ac=513,Ec=514,ko=515,wc=516,Rc=517,Vo=518,Go=519,Cc=35044;var Ho="300 es",Xe=2e3,Qi=2001;function Dh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Nh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nh.Float16Array=Float16Array);function Uh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ic(){let i=ji("canvas");return i.style.display="block",i}var Al={},Ri=null;function Wo(...i){let t="THREE."+i.shift();Ri?Ri("log",t,...i):console.log(t,...i)}function Pc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=Pc(i);let t="THREE."+i.shift();if(Ri)Ri("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=Pc(i);let t="THREE."+i.shift();if(Ri)Ri("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pn(...i){let t=i.join(" ");t in Al||(Al[t]=!0,Pt(...i))}function Lc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dc={[ar]:ar,[lr]:ur,[cr]:cr,[wi]:hr,[or]:or,[ur]:lr,[dr]:dr,[hr]:wi},gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var za=Math.PI/180,gr=180/Math.PI;function bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Fh(i,t){return(i%t+t)%t}function ka(i,t,e){return(1-e)*i+e*t}function Ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Oh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];if(m!==y||l!==u||c!==g||h!==_){let p=l*u+c*g+h*_+m*y;p<0&&(u=-u,g=-g,_=-_,y=-y,p=-p);let f=1-o;if(p<.9995){let T=Math.acos(p),C=Math.sin(T);f=Math.sin(f*T)/C,o=Math.sin(o*T)/C,l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,m=m*f+y*o}else{l=l*f+u*o,c=c*f+g*o,h=h*f+_*o,m=m*f+y*o;let T=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=T,c*=T,h*=T,m*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*g-c*u,t[e+1]=l*_+h*u+c*m-o*g,t[e+2]=c*_+h*g+o*u-l*m,t[e+3]=h*_-o*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"YXZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"ZXY":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"ZYX":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"YZX":this._x=u*h*m+c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m-u*g*_;break;case"XZY":this._x=u*h*m-c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m+u*g*_;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Va=new k,El=new _n,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],_=n[8],y=s[0],p=s[3],f=s[6],T=s[1],C=s[4],A=s[7],w=s[2],b=s[5],d=s[8];return r[0]=a*y+o*T+l*w,r[3]=a*p+o*C+l*b,r[6]=a*f+o*A+l*d,r[1]=c*y+h*T+m*w,r[4]=c*p+h*C+m*b,r[7]=c*f+h*A+m*d,r[2]=u*y+g*T+_*w,r[5]=u*p+g*C+_*b,r[8]=u*f+g*A+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*m+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=m*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=g*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ga.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ga.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ga=new Lt,wl=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zh(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Ki:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:Ki,toXYZ:wl,fromXYZ:Rl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:Zt,toXYZ:wl,fromXYZ:Rl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var Ht=zh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fi,_r=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fi===void 0&&(fi=ji("canvas")),fi.width=t.width,fi.height=t.height;let s=fi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kh=0,Ci=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ha(s[a].image)):r.push(Ha(s[a]))}else r=Ha(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ha(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_r.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Vh=0,Wa=new k,Re=class i extends gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fn,s=fn,r=ye,a=oi,o=ln,l=ze,c=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=bs(),this.name="",this.source=new Ci(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Io)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case pr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case pr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=Io;Re.DEFAULT_ANISOTROPY=1;var te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Wt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],_=l[9],y=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-y)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+y)<.1&&Math.abs(_+p)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,A=(g+1)/2,w=(f+1)/2,b=(h+u)/4,d=(m+y)/4,S=(_+p)/4;return C>A&&C>w?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=b/n,r=d/n):A>w?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=d/r,s=S/r),this.set(n,s,r,e),this}let T=Math.sqrt((p-_)*(p-_)+(m-y)*(m-y)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(p-_)/T,this.y=(m-y)/T,this.z=(u-h)/T,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xr=class extends gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Re({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ci(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fe=class extends xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ts=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vr=class extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ae,this.minFilter=ae,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,m,u,g,_,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,g,_,y,p)}set(t,e,n,s,r,a,o,l,c,h,m,u,g,_,y,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=u,f[3]=g,f[7]=_,f[11]=y,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pi.setFromMatrixColumn(t,0).length(),r=1/pi.setFromMatrixColumn(t,1).length(),a=1/pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,_=o*h,y=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+_*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,_=c*h,y=c*m;e[0]=u+y*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,_=c*h,y=c*m;e[0]=u-y*o,e[4]=-a*m,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*m,_=o*h,y=o*m;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+y,e[1]=l*m,e[5]=y*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=y-u*m,e[8]=_*m+g,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*m+_,e[10]=u-y*m}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,y=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+y,e[5]=a*h,e[9]=g*m-_,e[2]=_*m-g,e[6]=o*h,e[10]=y*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gh,t,Hh)}lookAt(t,e,n){let s=this.elements;return Pe.subVectors(t,e),Pe.lengthSq()===0&&(Pe.z=1),Pe.normalize(),Dn.crossVectors(n,Pe),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Pe.x+=1e-4:Pe.z+=1e-4,Pe.normalize(),Dn.crossVectors(n,Pe)),Dn.normalize(),Ps.crossVectors(Pe,Dn),s[0]=Dn.x,s[4]=Ps.x,s[8]=Pe.x,s[1]=Dn.y,s[5]=Ps.y,s[9]=Pe.y,s[2]=Dn.z,s[6]=Ps.z,s[10]=Pe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],_=n[2],y=n[6],p=n[10],f=n[14],T=n[3],C=n[7],A=n[11],w=n[15],b=s[0],d=s[4],S=s[8],D=s[12],R=s[1],N=s[5],G=s[9],L=s[13],B=s[2],H=s[6],$=s[10],V=s[14],K=s[3],W=s[7],Q=s[11],gt=s[15];return r[0]=a*b+o*R+l*B+c*K,r[4]=a*d+o*N+l*H+c*W,r[8]=a*S+o*G+l*$+c*Q,r[12]=a*D+o*L+l*V+c*gt,r[1]=h*b+m*R+u*B+g*K,r[5]=h*d+m*N+u*H+g*W,r[9]=h*S+m*G+u*$+g*Q,r[13]=h*D+m*L+u*V+g*gt,r[2]=_*b+y*R+p*B+f*K,r[6]=_*d+y*N+p*H+f*W,r[10]=_*S+y*G+p*$+f*Q,r[14]=_*D+y*L+p*V+f*gt,r[3]=T*b+C*R+A*B+w*K,r[7]=T*d+C*N+A*H+w*W,r[11]=T*S+C*G+A*$+w*Q,r[15]=T*D+C*L+A*V+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],_=t[3],y=t[7],p=t[11],f=t[15],T=l*g-c*u,C=o*g-c*m,A=o*u-l*m,w=a*g-c*h,b=a*u-l*h,d=a*m-o*h;return e*(y*T-p*C+f*A)-n*(_*T-p*w+f*b)+s*(_*C-y*w+f*d)-r*(_*A-y*b+p*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],_=t[12],y=t[13],p=t[14],f=t[15],T=e*o-n*a,C=e*l-s*a,A=e*c-r*a,w=n*l-s*o,b=n*c-r*o,d=s*c-r*l,S=h*y-m*_,D=h*p-u*_,R=h*f-g*_,N=m*p-u*y,G=m*f-g*y,L=u*f-g*p,B=T*L-C*G+A*N+w*R-b*D+d*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*L-l*G+c*N)*H,t[1]=(s*G-n*L-r*N)*H,t[2]=(y*d-p*b+f*w)*H,t[3]=(u*b-m*d-g*w)*H,t[4]=(l*R-a*L-c*D)*H,t[5]=(e*L-s*R+r*D)*H,t[6]=(p*A-_*d-f*C)*H,t[7]=(h*d-u*A+g*C)*H,t[8]=(a*G-o*R+c*S)*H,t[9]=(n*R-e*G-r*S)*H,t[10]=(_*b-y*A+f*T)*H,t[11]=(m*A-h*b-g*T)*H,t[12]=(o*D-a*N-l*S)*H,t[13]=(e*N-n*D+s*S)*H,t[14]=(y*C-_*w-p*T)*H,t[15]=(h*w-m*C+u*T)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,_=r*m,y=a*h,p=a*m,f=o*m,T=l*c,C=l*h,A=l*m,w=n.x,b=n.y,d=n.z;return s[0]=(1-(y+f))*w,s[1]=(g+A)*w,s[2]=(_-C)*w,s[3]=0,s[4]=(g-A)*b,s[5]=(1-(u+f))*b,s[6]=(p+T)*b,s[7]=0,s[8]=(_+C)*d,s[9]=(p-T)*d,s[10]=(1-(u+y))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=pi.set(s[0],s[1],s[2]).length(),o=pi.set(s[4],s[5],s[6]).length(),l=pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qe.copy(this);let c=1/a,h=1/o,m=1/l;return Qe.elements[0]*=c,Qe.elements[1]*=c,Qe.elements[2]*=c,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=m,Qe.elements[9]*=m,Qe.elements[10]*=m,e.setFromRotationMatrix(Qe),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===Xe)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qi)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xe,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===Xe)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qi)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pi=new k,Qe=new re,Gh=new k(0,0,0),Hh=new k(1,1,1),Dn=new k,Ps=new k,Pe=new k,Cl=new re,Il=new _n,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Il.setFromEuler(this),this.setFromQuaternion(Il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wh=0,Pl=new k,mi=new _n,bn=new re,Ls=new k,Xi=new k,Xh=new k,qh=new _n,Ll=new k(1,0,0),Dl=new k(0,1,0),Nl=new k(0,0,1),Ul={type:"added"},Yh={type:"removed"},gi={type:"childadded",child:null},Xa={type:"childremoved",child:null},qa=!0,Ya=!0,sn=class i extends gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new On,n=new _n,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Lt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=qa,this.matrixWorldAutoUpdate=Ya,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.multiply(mi),this}rotateOnWorldAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.premultiply(mi),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Dl,t)}rotateZ(t){return this.rotateOnAxis(Nl,t)}translateOnAxis(t,e){return Pl.copy(t).applyQuaternion(this.quaternion),this.position.add(Pl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Dl,t)}translateZ(t){return this.translateOnAxis(Nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Xi,Ls,this.up):bn.lookAt(Ls,Xi,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(bn),this.quaternion.premultiply(mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ul),gi.child=t,this.dispatchEvent(gi),gi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yh),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ul),gi.child=t,this.dispatchEvent(gi),gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,t,Xh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ya=t}};sn.DEFAULT_UP=new k(0,1,0);var ei=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zh={type:"move"},Ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),f=this._getHandJoint(c,y);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},je={h:0,s:0,l:0},$n={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=Fh(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Za(a,r,t+1/3),this.g=Za(a,r,t),this.b=Za(a,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=Nc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Ht.workingToColorSpace(Te.copy(this),t),Math.round(Wt(Te.r*255,0,255))*65536+Math.round(Wt(Te.g*255,0,255))*256+Math.round(Wt(Te.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(Te.copy(this),e);let n=Te.r,s=Te.g,r=Te.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=De){Ht.workingToColorSpace(Te.copy(this),t);let e=Te.r,n=Te.g,s=Te.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(je),this.setHSL(je.h+t,je.s+e,je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(je),t.getHSL($n),je.s===0&&(je.h=$n.h),$n.s===0&&($n.h=je.h);let n=ka(je.h,$n.h,e),s=ka(je.s,$n.s,e),r=ka(je.l,$n.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Te=new Xt;Xt.NAMES=Nc;var ns=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},tn=new k,Tn=new k,Ja=new k,An=new k,_i=new k,xi=new k,Fl=new k,$a=new k,Ka=new k,Qa=new k,ja=new te,to=new te,eo=new te,is=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),Tn.subVectors(n,e),Ja.subVectors(t,e);let a=tn.dot(tn),o=tn.dot(Tn),l=tn.dot(Ja),c=Tn.dot(Tn),h=Tn.dot(Ja),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ja.setScalar(0),to.setScalar(0),eo.setScalar(0),ja.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ja,r.x),a.addScaledVector(to,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),Tn.subVectors(t,e),tn.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),tn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_i.subVectors(s,n),xi.subVectors(r,n),$a.subVectors(t,n);let l=_i.dot($a),c=xi.dot($a);if(l<=0&&c<=0)return e.copy(n);Ka.subVectors(t,s);let h=_i.dot(Ka),m=xi.dot(Ka);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_i,a);Qa.subVectors(t,r);let g=_i.dot(Qa),_=xi.dot(Qa);if(_>=0&&g<=_)return e.copy(r);let y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(xi,o);let p=h*_-g*m;if(p<=0&&m-h>=0&&g-_>=0)return Fl.subVectors(r,s),o=(m-h)/(m-h+(g-_)),e.copy(s).addScaledVector(Fl,o);let f=1/(p+y+u);return a=y*f,o=u*f,e.copy(n).addScaledVector(_i,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ds.copy(n.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qi),Ns.subVectors(this.max,qi),vi.subVectors(t.a,qi),yi.subVectors(t.b,qi),Mi.subVectors(t.c,qi),!no(Jh,vi,yi,Mi,Ns)))return!1;Nn.subVectors(yi,vi),Un.subVectors(Mi,yi),Kn.subVectors(vi,Mi);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-Kn.z,Kn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,Kn.z,0,-Kn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-Kn.y,Kn.x,0];return no(e,vi,yi,Mi,Ns)?(Us.crossVectors(Nn,Un),e=[Us.x,Us.y,Us.z],no(e,vi,yi,Mi,Ns)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new k,new k,new k,new k,new k,new k,new k,new k],en=new k,Ds=new Bn,vi=new k,yi=new k,Mi=new k,Nn=new k,Un=new k,Kn=new k,qi=new k,Ns=new k,Us=new k,Qn=new k,Jh=[1,0,0,0,1,0,0,0,1];function no(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qn.fromArray(i,r);let o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),h=n.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ue=new k,Fs=new zt,$h=0,Ue=class extends gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$h++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?Xo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Oh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bh(t,this.array)}};var ss=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rs=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kh=new Bn,Yi=new k,io=new k,ni=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);let e=Yi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(io)),this.expandByPoint(Yi.copy(t.center).sub(io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qh=0,We=new re,so=new sn,Si=new k,Le=new Bn,Zi=new Bn,un=new k,Os=new k,Bs=new k,rn=class i extends gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dh(t)?rs:ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Lt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(Os.addVectors(this.boundingBox.min,Le.min),Bs.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(Os),this.boundingBox.expandByPoint(Bs)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zi.setFromBufferAttribute(o),this.morphTargetsRelative?(Os.addVectors(Le.min,Zi.min),Bs.addVectors(Le.max,Zi.max),Le.expandByPoint(Os),Le.expandByPoint(Bs)):(Le.expandByPoint(Zi.min),Le.expandByPoint(Zi.max))}Le.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(t,c),un.add(Si)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let h=new k,m=new k,u=new k,g=new zt,_=new zt,y=new zt,p=new k,f=new k;function T(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),g.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),m.sub(h),u.sub(h),_.sub(g),y.sub(g);let G=1/(_.x*y.y-y.x*_.y);isFinite(G)&&(p.copy(m).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(G),f.copy(u).multiplyScalar(_.x).addScaledVector(m,-y.x).multiplyScalar(G),o[D].add(p),o[R].add(p),o[N].add(p),l[D].add(f),l[R].add(f),l[N].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,R=C.length;D<R;++D){let N=C[D],G=N.start,L=N.count;for(let B=G,H=Math.min(t.count,G+L);B<H;B+=3)T(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let A=new k,w=new k,b=new k,d=new k;function S(D){b.fromBufferAttribute(s,D),d.copy(b);let R=o[D];A.copy(R),A.sub(b.multiplyScalar(b.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),w.crossVectors(d,R);let G=w.dot(l[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,G)}for(let D=0,R=n.count;D<R;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,m=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),y=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let f=0;f<h;f++)u[_++]=c[g++]}return new Ue(u,h,m)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ro=new k,jh=new k,tu=new Lt,nn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ro.subVectors(n,e).cross(jh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ro),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tu.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eu=0,zn=class extends gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=Ui,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wn=new k,ao=new k,zs=new k,ks=new k,as=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ao.copy(t).add(e).multiplyScalar(.5),zs.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(ao);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zs),o=ks.dot(this.direction),l=-ks.dot(zs),c=ks.lengthSq(),h=Math.abs(1-a*a),m,u,g,_;if(h>0)if(m=a*l-o,u=a*o-l,_=r*h,m>=0)if(u>=-_)if(u<=_){let y=1/h;m*=y,u*=y,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-_?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=_?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ao).addScaledVector(zs,u),g}intersectSphere(t,e){if(t.radius<0)return null;wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,y=e.y-a.y,p=e.z-a.z,f=n.x-a.x,T=n.y-a.y,C=n.z-a.z,A=Math.abs(l),w=Math.abs(c),b=Math.abs(h),d,S,D,R,N,G,L,B,H,$,V,K;if(A>=w&&A>=b?(D=l,G=m,H=_,K=f,l>=0?(d=c,S=h,R=u,N=g,L=y,B=p,$=T,V=C):(d=h,S=c,R=g,N=u,L=p,B=y,$=C,V=T)):w>=b?(D=c,G=u,H=y,K=T,c>=0?(d=h,S=l,R=g,N=m,L=p,B=_,$=C,V=f):(d=l,S=h,R=m,N=g,L=_,B=p,$=f,V=C)):(D=h,G=g,H=p,K=C,h>=0?(d=l,S=c,R=m,N=u,L=_,B=y,$=f,V=T):(d=c,S=l,R=u,N=m,L=y,B=_,$=T,V=f)),D===0)return null;let W=d/D,Q=S/D,gt=1/D,_t=R-W*G,kt=N-Q*G,Z=L-W*H,ft=B-Q*H,vt=$-W*K,At=V-Q*K,pt=vt*ft-At*Z,Nt=_t*At-kt*vt,ce=Z*kt-ft*_t;if(s){if(pt<0||Nt<0||ce<0)return null}else if((pt<0||Nt<0||ce<0)&&(pt>0||Nt>0||ce>0))return null;let Et=pt+Nt+ce;if(Et===0)return null;let Jt=gt*(pt*G+Nt*H+ce*K);return(Et>0?Jt<0:Jt>0)?null:this.at(Jt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yr=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ol=new re,jn=new as,Vs=new ni,Bl=new k,Gs=new k,Hs=new k,Ws=new k,zl=new k,kl=new k,Vl=new k,Xs=new zt,qs=new zt,Ys=new zt,oo=new te,Zs=new te,Gl=new k,Js=new k,Ye=class extends sn{constructor(t=new rn,e=new yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Zs.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(oo.fromBufferAttribute(a[c],e),o?Zs.addScaledVector(oo,m):Zs.addScaledVector(oo.sub(n),m))}n.add(Zs)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Vs.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Vs,Bl)===null||jn.origin.distanceToSquared(Bl)>(t.far-t.near)**2))&&(Ol.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],f=a[p.materialIndex],T=Math.max(p.start,g.start),C=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let A=T,w=C;A<w;A+=3){let b=o.getX(A),d=o.getX(A+1),S=o.getX(A+2);s=$s(this,f,t,n,c,h,m,b,d,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let p=_,f=y;p<f;p+=3){let T=o.getX(p),C=o.getX(p+1),A=o.getX(p+2);s=$s(this,a,t,n,c,h,m,T,C,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let p=u[_],f=a[p.materialIndex],T=Math.max(p.start,g.start),C=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let A=T,w=C;A<w;A+=3){let b=A,d=A+1,S=A+2;s=$s(this,f,t,n,c,h,m,b,d,S),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let p=_,f=y;p<f;p+=3){let T=p,C=p+1,A=p+2;s=$s(this,a,t,n,c,h,m,T,C,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function nu(i,t,e,n,s,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Hn,o),l===null)return null;Js.copy(o),Js.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Js);return c<e.near||c>e.far?null:{distance:c,point:Js.clone(),object:i}}function $s(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Gs),i.getVertexAttribute("position",l,Hs),i.getVertexAttribute("position",c,Ws);let h=nu(i,t,e,n,Gs,Hs,Ws,Gl);if(h){let m=new k;is.getBarycoord(Gl,Gs,Hs,Ws,m),s&&(i.getVertexAttribute("uv",o,Xs),i.getVertexAttribute("uv",l,qs),i.getVertexAttribute("uv",c,Ys),h.uv=new zt().addScaledVector(Xs,m.x).addScaledVector(qs,m.y).addScaledVector(Ys,m.z)),r&&(i.getVertexAttribute("uv1",o,Xs),i.getVertexAttribute("uv1",l,qs),i.getVertexAttribute("uv1",c,Ys),h.uv1=new zt().addScaledVector(Xs,m.x).addScaledVector(qs,m.y).addScaledVector(Ys,m.z)),a&&(i.getVertexAttribute("normal",o,zl),i.getVertexAttribute("normal",l,kl),i.getVertexAttribute("normal",c,Vl),h.normal=new k().addScaledVector(zl,m.x).addScaledVector(kl,m.y).addScaledVector(Vl,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};is.getNormal(Gs,Hs,Ws,u.normal),h.face=u,h.barycoord=m}return h}var Mr=class extends Re{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ae,h=ae,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=new ni,iu=new zt(.5,.5),Ks=new k,ii=class{constructor(t=new nn,e=new nn,n=new nn,s=new nn,r=new nn,a=new nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xe,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],_=r[8],y=r[9],p=r[10],f=r[11],T=r[12],C=r[13],A=r[14],w=r[15];if(s[0].setComponents(c-a,g-h,f-_,w-T).normalize(),s[1].setComponents(c+a,g+h,f+_,w+T).normalize(),s[2].setComponents(c+o,g+m,f+y,w+C).normalize(),s[3].setComponents(c-o,g-m,f-y,w-C).normalize(),n)s[4].setComponents(l,u,p,A).normalize(),s[5].setComponents(c-l,g-u,f-p,w-A).normalize();else if(s[4].setComponents(c-l,g-u,f-p,w-A).normalize(),e===Xe)s[5].setComponents(c+l,g+u,f+p,w+A).normalize();else if(e===Qi)s[5].setComponents(l,u,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){ti.center.set(0,0,0);let e=iu.distanceTo(t.center);return ti.radius=.7071067811865476+e,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hl=new re,Sr=class i{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(Hl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var br=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wl=new re,fo=new as,Qs=new ni,js=new k,os=class extends sn{constructor(t=new rn,e=new br){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),Qs.radius+=r,t.ray.intersectsSphere(Qs)===!1)return;Wl.copy(s).invert(),fo.copy(t.ray).applyMatrix4(Wl);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,m=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=u,y=g;_<y;_++){let p=c.getX(_);js.fromBufferAttribute(m,p),Xl(js,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let _=u,y=g;_<y;_++)js.fromBufferAttribute(m,_),Xl(js,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xl(i,t,e,n,s,r,a){let o=fo.distanceSqToPoint(i);if(o<e){let l=new k;fo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ls=class extends Re{constructor(t,e,n,s,r=ye,a=ye,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function m(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(m)}}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var cs=class extends Re{constructor(t=[],e=In,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Cn=class extends Re{constructor(t,e,n=an,s,r,a,o=ae,l=ae,c,h=mn,m=1){if(h!==mn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ci(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hs=class extends Cn{constructor(t,e=an,n=In,s,r,a=ae,o=ae,l,c=mn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},us=class extends Re{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pi=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(m,2));function _(y,p,f,T,C,A,w,b,d,S,D){let R=A/d,N=w/S,G=A/2,L=w/2,B=b/2,H=d+1,$=S+1,V=0,K=0,W=new k;for(let Q=0;Q<$;Q++){let gt=Q*N-L;for(let _t=0;_t<H;_t++){let kt=_t*R-G;W[y]=kt*T,W[p]=gt*C,W[f]=B,c.push(W.x,W.y,W.z),W[y]=0,W[p]=0,W[f]=b>0?1:-1,h.push(W.x,W.y,W.z),m.push(_t/d),m.push(1-Q/S),V+=1}}for(let Q=0;Q<S;Q++)for(let gt=0;gt<d;gt++){let _t=u+gt+H*Q,kt=u+gt+H*(Q+1),Z=u+(gt+1)+H*(Q+1),ft=u+(gt+1)+H*Q;l.push(_t,kt,ft),l.push(kt,Z,ft),K+=6}o.addGroup(g,K,D),g+=K,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var si=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,g=[],_=[],y=[],p=[];for(let f=0;f<h;f++){let T=f*u-a;for(let C=0;C<c;C++){let A=C*m-r;_.push(A,-T,0),y.push(0,0,1),p.push(C/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<o;T++){let C=T+c*f,A=T+c*(f+1),w=T+1+c*(f+1),b=T+1+c*f;g.push(C,A,b),g.push(A,w,b)}this.setIndex(g),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ql(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ql(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ae(i){let t={};for(let e=0;e<i.length;e++){let n=ci(i[e]);for(let s in n)t[s]=n[s]}return t}function ql(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function su(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Uc={clone:ci,merge:Ae},ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ci(t.uniforms),this.uniformsGroups=su(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tr=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ar=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Er=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var kn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wr=class extends kn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:co,endingEnd:co}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ho:r=t,o=2*e-n;break;case uo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ho:a=t,l=2*n-e;break;case uo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),y=_*_,p=y*_,f=-u*p+2*u*y-u*_,T=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*_+1,C=(-1-g)*p+(1.5+g)*y+.5*_,A=g*p-g*y;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+T*a[c+w]+C*a[l+w]+A*a[m+w];return r}},Rr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},Cr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ir=class extends kn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),y=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let y=a[c+_],p=a[l+_],f=g*u+_*2,T=m[f],C=m[f+1],A=t*u+_*2,w=h[A],b=h[A+1],d=lu(n,e,T,w,s);r[_]=Fc(d,y,C,b,p)}return r}};function Fc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ou(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Fc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ou(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Be=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bi(e,this.TimeBufferType),this.values=bi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bi(t.times,Array),values:bi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),tr(t.settings)&&(n.settings={inTangents:bi(t.settings.inTangents,Array),outTangents:bi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ir(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ji:e=this.InterpolantFactoryMethodDiscrete;break;case mr:e=this.InterpolantFactoryMethodLinear;break;case sr:e=this.InterpolantFactoryMethodSmooth;break;case lo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return sr;case this.InterpolantFactoryMethodBezier:return lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;tr(this.settings)&&(Yl(this.settings.inTangents,t),Yl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;tr(this.settings)&&(Zl(this.settings.inTangents,t),Zl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Uh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,g=m+n;for(let _=0;_!==n;++_){let y=e[m+_];if(y!==e[u+_]||y!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,tr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Be.prototype.ValueTypeName="";Be.prototype.TimeBufferType=Float32Array;Be.prototype.ValueBufferType=Float32Array;Be.prototype.DefaultInterpolation=mr;var Vn=class extends Be{constructor(t,e,n){super(t,e,n)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Ji;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Pr.prototype.ValueTypeName="color";var Lr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Lr.prototype.ValueTypeName="number";var Dr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},ds=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dr(this.times,this.values,this.getValueSize(),t)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Be{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ji;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="vector";var Ur=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],_=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oc=new Ur,Fr=class{constructor(t){this.manager=t!==void 0?t:Oc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fr.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new k,nr=new _n,dn=new k,fs=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(er,nr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(er,nr,dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(er,nr,dn),dn.x===1&&dn.y===1&&dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(er,nr,dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fn=new k,Jl=new zt,$l=new zt,Ne=class extends fs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,$l),e.subVectors($l,Jl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(za*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Li=class extends fs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ti=-90,Ai=1,Di=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Ti,Ai,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Ti,Ai,t,e);r.layers=this.layers,this.add(r);let a=new Ne(Ti,Ai,t,e);a.layers=this.layers,this.add(a);let o=new Ne(Ti,Ai,t,e);o.layers=this.layers,this.add(o);let l=new Ne(Ti,Ai,t,e);l.layers=this.layers,this.add(l);let c=new Ne(Ti,Ai,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Or=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yo="\\[\\]\\.:\\/",cu=new RegExp("["+Yo+"]","g"),Zo="[^"+Yo+"]",hu="[^"+Yo.replace("\\.","")+"]",uu=/((?:WC+[\/:])*)/.source.replace("WC",Zo),du=/(WCOD+)?/.source.replace("WCOD",hu),fu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zo),pu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zo),mu=new RegExp("^"+uu+du+fu+pu+"$"),gu=["material","materials","bones","map"],ir=["__proto__","constructor","prototype"],po=class{constructor(t,e,n){let s=n||jt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},jt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cu,"")}static parseTrackName(t){let e=mu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ir.includes(n)||ir.includes(e.objectIndex)||ir.includes(s)||ir.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=po;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var mo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Jo(i,t,e,n){let s=_u(n);switch(e){case Fo:return i*t;case Bo:return i*t/s.components*s.byteLength;case Gr:return i*t/s.components*s.byteLength;case Xn:return i*t*2/s.components*s.byteLength;case Hr:return i*t*2/s.components*s.byteLength;case Oo:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Wr:return i*t*4/s.components*s.byteLength;case _s:case xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vs:case ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qr:case Zr:return Math.max(i,16)*Math.max(t,8)/4;case Xr:case Yr:return Math.max(i,8)*Math.max(t,8)/2;case Jr:case $r:case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Ms:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ma:case ga:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xa:case va:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ss:case ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _u(i){switch(i){case ze:case Lo:return{byteLength:1,components:1};case Fi:case Do:case on:return{byteLength:2,components:1};case kr:case Vr:return{byteLength:2,components:4};case an:case zr:case Ze:return{byteLength:4,components:1};case No:case Uo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vu(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let y=u[g],p=u[_];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++g,u[g]=p)}u.length=g+1;for(let _=0,y=u.length;_<y;_++){let p=u[_];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mu=`#ifdef USE_ALPHAHASH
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
#endif`,Su=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,wu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ru=`#ifdef USE_BATCHING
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
#endif`,Cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Du=`#ifdef USE_IRIDESCENCE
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
#endif`,Nu=`#ifdef USE_BUMPMAP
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
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hu=`#define PI 3.141592653589793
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
} // validated`,Wu=`vec3 transformedNormal = objectNormal;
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
#endif`,Xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",$u=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ju=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,id=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ud=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gd=`PhysicalMaterial material;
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
#endif`,_d=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xd=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Md=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dd=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gd=`#ifdef USE_NORMALMAP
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
#endif`,Hd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ef=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rf=`float getShadowMask() {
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
}`,af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mf=`uniform sampler2D t2D;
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
}`,Sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ef=`#include <common>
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
}`,wf=`#if DEPTH_PACKING == 3200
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
}`,Rf=`#define DISTANCE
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
}`,Cf=`#define DISTANCE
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
}`,If=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`uniform float scale;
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
}`,Df=`uniform vec3 diffuse;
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
}`,Nf=`#include <common>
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Ff=`#define LAMBERT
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
}`,Of=`#define LAMBERT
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
}`,Bf=`#define MATCAP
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
}`,zf=`#define MATCAP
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
}`,kf=`#define NORMAL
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
}`,Vf=`#define NORMAL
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
}`,Gf=`#define PHONG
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
}`,Hf=`#define PHONG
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,qf=`#define TOON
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
}`,Yf=`#define TOON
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
}`,Zf=`uniform float size;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,Kf=`uniform vec3 color;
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
}`,Qf=`uniform float rotation;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:yu,alphahash_pars_fragment:Mu,alphamap_fragment:Su,alphamap_pars_fragment:bu,alphatest_fragment:Tu,alphatest_pars_fragment:Au,aomap_fragment:Eu,aomap_pars_fragment:wu,batching_pars_vertex:Ru,batching_vertex:Cu,begin_vertex:Iu,beginnormal_vertex:Pu,bsdfs:Lu,iridescence_fragment:Du,bumpmap_pars_fragment:Nu,clipping_planes_fragment:Uu,clipping_planes_pars_fragment:Fu,clipping_planes_pars_vertex:Ou,clipping_planes_vertex:Bu,color_fragment:zu,color_pars_fragment:ku,color_pars_vertex:Vu,color_vertex:Gu,common:Hu,defaultnormal_vertex:Wu,displacementmap_pars_vertex:Xu,displacementmap_vertex:qu,emissivemap_fragment:Yu,emissivemap_pars_fragment:Zu,colorspace_fragment:Ju,colorspace_pars_fragment:$u,envmap_fragment:Ku,envmap_common_pars_fragment:Qu,envmap_pars_fragment:ju,envmap_pars_vertex:td,envmap_physical_pars_fragment:ud,envmap_vertex:ed,fog_vertex:nd,fog_pars_vertex:id,fog_fragment:sd,fog_pars_fragment:rd,gradientmap_pars_fragment:ad,lightmap_pars_fragment:od,lights_lambert_fragment:ld,lights_lambert_pars_fragment:cd,lights_pars_begin:hd,lights_toon_fragment:dd,lights_toon_pars_fragment:fd,lights_phong_fragment:pd,lights_phong_pars_fragment:md,lights_physical_fragment:gd,lights_physical_pars_fragment:_d,lights_fragment_begin:xd,lights_fragment_maps:vd,lights_fragment_end:yd,lightprobes_pars_fragment:Md,logdepthbuf_fragment:Sd,logdepthbuf_pars_fragment:bd,logdepthbuf_pars_vertex:Td,logdepthbuf_vertex:Ad,map_fragment:Ed,map_pars_fragment:wd,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Pd,morphinstance_vertex:Ld,morphcolor_vertex:Dd,morphnormal_vertex:Nd,morphtarget_pars_vertex:Ud,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Vd,normalmap_pars_fragment:Gd,clearcoat_normal_fragment_begin:Hd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:qd,opaque_fragment:Yd,packing:Zd,premultiplied_alpha_fragment:Jd,project_vertex:$d,dithering_fragment:Kd,dithering_pars_fragment:Qd,roughnessmap_fragment:jd,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:ef,shadowmap_pars_vertex:nf,shadowmap_vertex:sf,shadowmask_pars_fragment:rf,skinbase_vertex:af,skinning_pars_vertex:of,skinning_vertex:lf,skinnormal_vertex:cf,specularmap_fragment:hf,specularmap_pars_fragment:uf,tonemapping_fragment:df,tonemapping_pars_fragment:ff,transmission_fragment:pf,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:_f,uv_vertex:xf,worldpos_vertex:vf,background_vert:yf,background_frag:Mf,backgroundCube_vert:Sf,backgroundCube_frag:bf,cube_vert:Tf,cube_frag:Af,depth_vert:Ef,depth_frag:wf,distance_vert:Rf,distance_frag:Cf,equirect_vert:If,equirect_frag:Pf,linedashed_vert:Lf,linedashed_frag:Df,meshbasic_vert:Nf,meshbasic_frag:Uf,meshlambert_vert:Ff,meshlambert_frag:Of,meshmatcap_vert:Bf,meshmatcap_frag:zf,meshnormal_vert:kf,meshnormal_frag:Vf,meshphong_vert:Gf,meshphong_frag:Hf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:qf,meshtoon_frag:Yf,points_vert:Zf,points_frag:Jf,shadow_vert:$f,shadow_frag:Kf,sprite_vert:Qf,sprite_frag:jf},Es=class extends Fe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:ri});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=ye),new Di(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ta=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Di(1,10,null),this._boxMesh=new Ye(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===In||t.mapping===Wn?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Aa(i,t,e){return new Es(i,{minFilter:oi,generateMipmaps:t,type:on,colorSpace:$i,depthBuffer:e})}function Bi(i,t,e){return new Oe({name:i,uniforms:t,vertexShader:Ot.cube_vert,fragmentShader:e,side:Ce,blending:ri,depthTest:!1,depthWrite:!1})}function Bc(i){return Bi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zc(i){return Bi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tp=256,kc=256,ep=512,Qo=class{constructor(t){this._cubeMapGenerator=new Ta(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ma(6/r),16),tp),o=Math.min(2*a,kc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Aa(a,!1,!1),n.texture.minFilter=ye);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=np());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===In||t.mapping===Wn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ma(s),kc),ep);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Aa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function np(){return Bi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Ae([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Ae([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Ae([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Ae([dt.points,dt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Ae([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Ae([dt.common,dt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Ae([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Ae([dt.sprite,dt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:Ae([dt.common,dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:Ae([dt.lights,dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Sn.physical={uniforms:Ae([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Sa={r:0,b:0,g:0},ip=new re,ah=new Lt;ah.set(-1,0,0,0,1,0,0,0,1);function sp(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,_=null;function y(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let d=b.mapping;(d===In||d===Wn||d===ms||d===gs)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,d=g.get(w);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(w,d));let S=w.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==S){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new Qo(i)),d.renderTarget=_.fromTexture(b,S,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function f(w){let b=!1,d=y(w);d===null?C(a,o):d&&d.isColor&&(C(d,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(w,b){let d=y(b);d&&d.isCubeTexture?(c===void 0&&(c=new Ye(new Pi(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:ci(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ah),c.material.toneMapped=Ht.getTransfer(d.colorSpace)!==Zt,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ye(new si(2,2),new Oe({name:"BackgroundMaterial",uniforms:ci(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(d.colorSpace)!==Zt,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function C(w,b){w.getRGB(Sa,qo(i)),e.buffers.color.setClear(Sa.r,Sa.g,Sa.b,b,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,C(a,o)},render:f,addToRenderList:T,dispose:A}}function rp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,G,L,B,H){let $=!1,V=m(N,B,L,G);r!==V&&(r=V,c(r.object)),$=g(N,B,L,H),$&&_(N,B,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,A(N,G,L,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function m(N,G,L,B){let H=B.wireframe===!0,$=n[G.id];$===void 0&&($={},n[G.id]=$);let V=N.isInstancedMesh===!0?N.id:0,K=$[V];K===void 0&&(K={},$[V]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let Q=W[H];return Q===void 0&&(Q=u(l()),W[H]=Q),Q}function u(N){let G=[],L=[],B=[];for(let H=0;H<e;H++)G[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function g(N,G,L,B){let H=r.attributes,$=G.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=H[W],_t=$[W];if(_t===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor)),gt===void 0||gt.attribute!==_t||_t&&gt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function _(N,G,L,B){let H={},$=G.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let gt=$[W];gt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor));let _t={};_t.attribute=gt,gt&&gt.data&&(_t.data=gt.data),H[W]=_t,V++}r.attributes=H,r.attributesNum=V,r.index=B}function y(){let N=r.newAttributes;for(let G=0,L=N.length;G<L;G++)N[G]=0}function p(N){f(N,0)}function f(N,G){let L=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),H[N]!==G&&(i.vertexAttribDivisor(N,G),H[N]=G)}function T(){let N=r.newAttributes,G=r.enabledAttributes;for(let L=0,B=G.length;L<B;L++)G[L]!==N[L]&&(i.disableVertexAttribArray(L),G[L]=0)}function C(N,G,L,B,H,$,V){V===!0?i.vertexAttribIPointer(N,G,L,H,$):i.vertexAttribPointer(N,G,L,B,H,$)}function A(N,G,L,B){y();let H=B.attributes,$=L.getAttributes(),V=G.defaultAttributeValues;for(let K in $){let W=$[K];if(W.location>=0){let Q=H[K];if(Q===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let gt=Q.normalized,_t=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;let Z=kt.buffer,ft=kt.type,vt=kt.bytesPerElement,At=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===zr;if(Q.isInterleavedBufferAttribute){let pt=Q.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ce=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)f(W.location+Et,pt.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Et=0;Et<W.locationSize;Et++)C(W.location+Et,_t/W.locationSize,ft,gt,Nt*vt,(ce+_t/W.locationSize*Et)*vt,At)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<W.locationSize;pt++)f(W.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<W.locationSize;pt++)p(W.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<W.locationSize;pt++)C(W.location+pt,_t/W.locationSize,ft,gt,_t*vt,_t/W.locationSize*pt*vt,At)}}else if(V!==void 0){let gt=V[K];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(W.location,gt);break;case 3:i.vertexAttrib3fv(W.location,gt);break;case 4:i.vertexAttrib4fv(W.location,gt);break;default:i.vertexAttrib1fv(W.location,gt)}}}}T()}function w(){D();for(let N in n){let G=n[N];for(let L in G){let B=G[L];for(let H in B){let $=B[H];for(let V in $)h($[V].object),delete $[V];delete B[H]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let L in G){let B=G[L];for(let H in B){let $=B[H];for(let V in $)h($[V].object),delete $[V];delete B[H]}}delete n[N.id]}function d(N){for(let G in n){let L=n[G];for(let B in L){let H=L[B];if(H[N.id]===void 0)continue;let $=H[N.id];for(let V in $)h($[V].object),delete $[V];delete H[N.id]}}}function S(N){for(let G in n){let L=n[G],B=N.isInstancedMesh===!0?N.id:0,H=L[B];if(H!==void 0){for(let $ in H){let V=H[$];for(let K in V)h(V[K].object),delete V[K];delete H[$]}delete L[B],Object.keys(L).length===0&&delete n[G]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:p,disableUnusedAttributes:T}}function ap(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function op(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==ln&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==ze&&d!==Ze&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:A,maxSamples:w,samples:b}}function lp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new nn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let _=m.clippingPlanes,y=m.clipIntersection,p=m.clipShadows,f=i.get(m);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let T=r?0:n,C=T*4,A=f.clippingState||null;l.value=A,A=h(_,u,C,g);for(let w=0;w!==C;++w)A[w]=e[w];f.clippingState=A,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,_){let y=m!==null?m.length:0,p=null;if(y!==0){if(p=l.value,_!==!0||p===null){let f=g+y*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,A=g;C!==y;++C,A+=4)a.copy(m[C]).applyMatrix4(T,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var Vc=256,cp=3,hp=20,oh=256,lh=16,up=3,dp=new k,fp=new Xt,Ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ta(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=dp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(fp));let p=new Di(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vc,Ma(t))}_fromTexture(t,e){t.mapping===In||t.mapping===Wn?this._setSize(t.image.length===0?Vc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Aa(t,!1,!1),n=Math.log2(t)-cp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Aa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pp(),this._integrationMaterial=mp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-up)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(oh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function pp(){return Bi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${oh}u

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
	`)}function mp(){return Bi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lh}},`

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
	`)}function gp(){return Bi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hp}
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
	`)}function _p(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===ms||g===gs)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Es(_.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===ms||g===gs,y=g===In||g===Wn;if(_||y){let p=e.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ea(i)),p=_?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let T=u.image;return _&&T&&T.height>0||y&&T&&l(T)?(n===null&&(n=new Ea(i)),p=_?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===ms?u.mapping=In:g===gs&&(u.mapping=Wn),u}function l(u){let g=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function xp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pn("WebGLRenderer: "+n+" extension not supported."),s}}}function vp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(_){let y=_.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function m(_){let y=_.index,p=_.attributes.position,f=0;if(p===void 0)return;let T=y!==null?y.count:p.count-1,C=p.count>=65535?rs:ss,A=new C(Math.ceil(T/3)*6,1),w=A.array;if(y!==null){let d=y.array;f=y.version;for(let S=0,D=0;S<T;S+=3){let R=d[S+0],N=d[S+1],G=d[S+2];w[D++]=R,w[D++]=N,w[D++]=N,w[D++]=G,w[D++]=G,w[D++]=R}}else{f=p.version;for(let d=0,S=0;d<T;d+=3){let D=d+0,R=d+1,N=d+2;w[S++]=D,w[S++]=R,w[S++]=R,w[S++]=N,w[S++]=N,w[S++]=D}}A.version=f;let b=r.get(_);b&&t.remove(b),r.set(_,A)}function u(_){let y=r.get(_);if(y){let p=_.index;p!==null&&y.version<p.version&&m(_)}else m(_);return r.get(_)}function g(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function yp(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let y=0;for(let p=0;p<g;p++)y+=u[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sp(i,t,e){let n=new WeakMap,s=new te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],C=0;g===!0&&(C=1),_===!0&&(C=2),y===!0&&(C=3);let A=o.attributes.position.count*C,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*w*4*m),d=new ts(b,A,w,m);d.type=Ze,d.needsUpdate=!0;let S=C*4;for(let R=0;R<m;R++){let N=p[R],G=f[R],L=T[R],B=A*w*4*R;for(let H=0;H<N.count;H++){let $=H*S;g===!0&&(s.fromBufferAttribute(N,H),b[B+$+0]=s.x,b[B+$+1]=s.y,b[B+$+2]=s.z,b[B+$+3]=0),_===!0&&(s.fromBufferAttribute(G,H),b[B+$+4]=s.x,b[B+$+5]=s.y,b[B+$+6]=s.z,b[B+$+7]=0),y===!0&&(s.fromBufferAttribute(L,H),b[B+$+8]=s.x,b[B+$+9]=s.y,b[B+$+10]=s.z,b[B+$+11]=L.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new zt(A,w)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function bp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tp={[bo]:"LINEAR_TONE_MAPPING",[To]:"REINHARD_TONE_MAPPING",[Ao]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};function Ap(i,t,e,n,s,r){let a=new Fe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rn;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));let m=new Tr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,m),g=new Li(-1,1,1,-1,0,1),_=null,y=null,p=!1,f,T=null,C=[],A=!1,w=performance.now();this.setSize=function(b,d){a.setSize(b,d),o!==null&&o.setSize(b,d),l!==null&&l.setSize(b,d);for(let S=0;S<C.length;S++){let D=C[S];D.setSize&&D.setSize(b,d)}},this.setEffects=function(b){C=b,A=C.length>0&&C[0].isRenderPass===!0;let d=a.width,S=a.height;C.length>0&&o===null&&(o=new Fe(d,S,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Fe(d,S,{type:on,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Cn(d,S),r===!0&&(c.format=yn,c.type=li)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<C.length;R++){let N=C[R];N.setSize&&N.setSize(d,S),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,d){if(p||b.toneMapping===vn&&C.length===0)return!1;if(T=d,d!==null){let S=d.width,D=d.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return A===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=vn,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=f,p=!0;let d=performance.now(),S=(d-w)/1e3;w=d;let D=a,R=o;for(let N=0;N<C.length;N++){let G=C[N];G.enabled!==!1&&(G.render(b,R,D,S),G.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,m.defines={},Ht.getTransfer(_)===Zt&&(m.defines.SRGB_TRANSFER="");let N=Tp[y];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(T),b.render(u,g),T=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var ch=new Re,hh=new Cn(1,1),uh=new hs(1),dh=new ts,fh=new vr,ph=new cs,Gc=[],Hc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),qc=new Float32Array(4);function zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gc[s];if(r===void 0&&(r=new Float32Array(s),Gc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ra(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ep(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;qc.set(n),i.uniformMatrix2fv(this.addr,!1,qc),me(e,n)}}function Pp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),me(e,n)}}function Lp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),me(e,n)}}function Dp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ca(i){return i.version===0&&(i.compareFunction=Go,i.needsUpdate=!0),i}function Vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ca(hh):r=ch,e.setTexture2D(t||r,s)}function Gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fh,s)}function Hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ca(uh):r=ph,e.setTextureCube(t||r,s)}function Wp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dh,s)}function Xp(i){switch(i){case 5126:return Ep;case 35664:return wp;case 35665:return Rp;case 35666:return Cp;case 35674:return Ip;case 35675:return Pp;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Np;case 35668:case 35672:return Up;case 35669:case 35673:return Fp;case 5125:return Op;case 36294:return Bp;case 36295:return zp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(i,t){i.uniform1fv(this.addr,t)}function Yp(i,t){let e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Zp(i,t){let e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Jp(i,t){let e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function $p(i,t){let e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kp(i,t){let e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qp(i,t){let e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jp(i,t){i.uniform1iv(this.addr,t)}function tm(i,t){i.uniform2iv(this.addr,t)}function em(i,t){i.uniform3iv(this.addr,t)}function nm(i,t){i.uniform4iv(this.addr,t)}function im(i,t){i.uniform1uiv(this.addr,t)}function sm(i,t){i.uniform2uiv(this.addr,t)}function rm(i,t){i.uniform3uiv(this.addr,t)}function am(i,t){i.uniform4uiv(this.addr,t)}function om(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ca(hh):a=ch;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lm(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fh,r[a])}function cm(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ca(uh):a=ph;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hm(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dh,r[a])}function um(i){switch(i){case 5126:return qp;case 35664:return Yp;case 35665:return Zp;case 35666:return Jp;case 35674:return $p;case 35675:return Kp;case 35676:return Qp;case 5124:case 35670:return jp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}var jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xp(e.type)}},tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=um(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},$o=/(\w+)(\])?(\[|\.)?/g;function Yc(i,t){i.seq.push(t),i.map[t.id]=t}function dm(i,t,e){let n=i.name,s=n.length;for($o.lastIndex=0;;){let r=$o.exec(n),a=$o.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yc(e,c===void 0?new jo(o,i,t):new tl(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new el(o),Yc(e,m)),e=m}}}var Oi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);dm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fm=37297,pm=0;function mm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Jc=new Lt;function gm(i){Ht._getMatrix(Jc,Ht.workingColorSpace,i);let t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Ki:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mm(i.getShaderSource(t),o)}else return r}function _m(i,t){let e=gm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xm={[bo]:"Linear",[To]:"Reinhard",[Ao]:"Cineon",[Eo]:"ACESFilmic",[Ro]:"AgX",[Co]:"Neutral",[wo]:"Custom"};function vm(i,t){let e=xm[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ba=new k;function ym(){Ht.getLuminanceCoefficients(ba);let i=ba.x.toFixed(4),t=ba.y.toFixed(4),e=ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function Sm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function As(i){return i!==""}function Kc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(Tm,Am)}function Am(i,t){let e=Ot[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nl(e)}var Em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(Em,wm)}function wm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Rm={[ps]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function Cm(i){return Rm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Im={[Wn]:"ENVMAP_MODE_REFRACTION"};function Pm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Im[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lm={[So]:"ENVMAP_BLENDING_MULTIPLY",[xc]:"ENVMAP_BLENDING_MIX",[vc]:"ENVMAP_BLENDING_ADD"};function Dm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lm[i.combine]||"ENVMAP_BLENDING_NONE"}function Nm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pm(e),m=Dm(e),u=Mm(e),g=Sm(r),_=s.createProgram(),y,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),p.length>0&&(p+=`
`)):(y=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),p=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?Ot.tonemapping_pars_fragment:"",e.toneMapping!==vn?vm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,_m("linearToOutputTexel",e.outputColorSpace),ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),a=nl(a),a=Kc(a,e),a=Qc(a,e),o=nl(o),o=Kc(o,e),o=Qc(o,e),a=jc(a),o=jc(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=f+y+a,C=f+p+o,A=Zc(s,s.VERTEX_SHADER,T),w=Zc(s,s.FRAGMENT_SHADER,C);s.attachShader(_,A),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(A)||"",L=s.getShaderInfoLog(w)||"",B=N.trim(),H=G.trim(),$=L.trim(),V=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,w);else{let W=$c(s,A,"vertex"),Q=$c(s,w,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+Q)}else B!==""?Pt("WebGLProgram: Program Info Log:",B):(H===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(A),s.deleteShader(w),d=new Oi(s,_),S=bm(s,_)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,fm)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=w,this}var Um=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sl(t),e.set(t,n)),n}},sl=class{constructor(t){this.id=Um++,this.code=t,this.usedTimes=0}};function Fm(i){return i===Xn||i===Ms||i===Ss}function Om(i,t,e,n,s,r){let a=new es,o=new il,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,S,D,R,N,G){let L=R.fog,B=N.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,V=t.get(d.envMap||H,$),K=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Pt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,gt=Q!==void 0?Q.length:0,_t=0;B.morphAttributes.position!==void 0&&(_t=1),B.morphAttributes.normal!==void 0&&(_t=2),B.morphAttributes.color!==void 0&&(_t=3);let kt,Z,ft,vt;if(K){let ut=Sn[K];kt=ut.vertexShader,Z=ut.fragmentShader}else{kt=d.vertexShader,Z=d.fragmentShader;let ut=o.getVertexShaderStage(d),Ft=o.getFragmentShaderStage(d);o.update(d,ut,Ft),ft=ut.id,vt=Ft.id}let At=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,ce=N.isBatchedMesh===!0,Et=!!d.map,Jt=!!d.matcap,ee=!!V,Vt=ee&&V.isPMREMTexture===!0,xe=!!d.aoMap,oe=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,ne=!!d.normalMap,Je=!!d.displacementMap,ve=!!d.emissiveMap,Ie=!!d.metalnessMap,Ve=!!d.roughnessMap,Ge=d.anisotropy>0,P=d.clearcoat>0,He=d.diffuseRoughness>0,ie=d.dispersion>0,se=d.retroreflectivity>0,rt=d.iridescence>0,de=d.sheen>0,wt=d.transmission>0,Dt=Ge&&!!d.anisotropyMap,M=P&&!!d.clearcoatMap,x=P&&!!d.clearcoatNormalMap,U=P&&!!d.clearcoatRoughnessMap,j=He&&!!d.diffuseRoughnessMap,J=rt&&!!d.iridescenceMap,it=rt&&!!d.iridescenceThicknessMap,at=de&&!!d.sheenColorMap,q=de&&!!d.sheenRoughnessMap,Y=!!d.specularMap,st=!!d.specularColorMap,xt=!!d.specularIntensityMap,E=wt&&!!d.transmissionMap,X=wt&&!!d.thicknessMap,tt=!!d.gradientMap,nt=!!d.alphaMap,ct=d.alphaTest>0,ht=!!d.alphaHash,Rt=!!d.extensions,et=vn;d.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=Vt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,bt={shaderID:K,shaderType:d.type,shaderName:d.name,vertexShader:kt,fragmentShader:Z,defines:d.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ce,batchingColor:ce&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Et,matcap:Jt,envMap:ee,envMapMode:ee&&V.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Ut.length-1:null,envMapSize:Vt?Ut[0].width:null,aoMap:xe,lightMap:oe,bumpMap:ke,normalMap:ne,displacementMap:Je,emissiveMap:ve,normalMapObjectSpace:ne&&d.normalMapType===Sc,normalMapTangentSpace:ne&&d.normalMapType===zo,packedNormalMap:ne&&d.normalMapType===zo&&Fm(d.normalMap.format),metalnessMap:Ie,roughnessMap:Ve,anisotropy:Ge,anisotropyMap:Dt,clearcoat:P,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:He,diffuseRoughnessMap:j,dispersion:ie,retroreflection:se,iridescence:rt,iridescenceMap:J,iridescenceThicknessMap:it,sheen:de,sheenColorMap:at,sheenRoughnessMap:q,specularMap:Y,specularColorMap:st,specularIntensityMap:xt,transmission:wt,transmissionMap:E,thicknessMap:X,gradientMap:tt,opaque:d.transparent===!1&&d.blending===Ui&&d.alphaToCoverage===!1,alphaMap:nt,alphaTest:ct,alphaHash:ht,combine:d.combine,mapUv:Et&&g(d.map.channel),aoMapUv:xe&&g(d.aoMap.channel),lightMapUv:oe&&g(d.lightMap.channel),bumpMapUv:ke&&g(d.bumpMap.channel),normalMapUv:ne&&g(d.normalMap.channel),displacementMapUv:Je&&g(d.displacementMap.channel),emissiveMapUv:ve&&g(d.emissiveMap.channel),metalnessMapUv:Ie&&g(d.metalnessMap.channel),roughnessMapUv:Ve&&g(d.roughnessMap.channel),anisotropyMapUv:Dt&&g(d.anisotropyMap.channel),clearcoatMapUv:M&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:it&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:at&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:q&&g(d.sheenRoughnessMap.channel),specularMapUv:Y&&g(d.specularMap.channel),specularColorMapUv:st&&g(d.specularColorMap.channel),specularIntensityMapUv:xt&&g(d.specularIntensityMap.channel),transmissionMapUv:E&&g(d.transmissionMap.channel),thicknessMapUv:X&&g(d.thicknessMap.channel),alphaMapUv:nt&&g(d.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ne||Ge),vertexNormals:!!B.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Et||nt),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||B.attributes.normal===void 0&&ne===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&d.map.isVideoTexture===!0&&Ht.getTransfer(d.map.colorSpace)===Zt,decodeVideoTextureEmissive:ve&&d.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(d.emissiveMap.colorSpace)===Zt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===xn,flipSided:d.side===Ce,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Rt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&d.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function y(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)S.push(D),S.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(p(S,d),f(S,d)),S.push(d.customProgramCacheKey),S.join()}function p(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function f(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function T(d){let S=u[d.type],D;if(S){let R=Sn[S];D=Uc.clone(R.uniforms)}else D=d.uniforms;return D}function C(d,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new Nm(i,S,d,s),c.push(D),h.set(S,D)),D}function A(d){if(--d.usedTimes===0){let S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:T,acquireProgram:C,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:b}}function Bm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,y,p,f){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:f},i[t]=T):(T.id=u.id,T.object=u,T.geometry=g,T.material=_,T.materialVariant=a(u),T.groupOrder=y,T.renderOrder=u.renderOrder,T.z=p,T.group=f),t++,T}function l(u,g,_,y,p,f,T){T.reversedDepth===!0&&(p=-p);let C=o(u,g,_,y,p,f);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(u,g,_,y,p,f){let T=o(u,g,_,y,p,f);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,g){e.length>1&&e.sort(u||zm),n.length>1&&n.sort(g||eh),s.length>1&&s.sort(g||eh)}function m(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function km(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nh,i.set(n,[a])):s>=r.length?(a=new nh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Gm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hm=0;function Wm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xm(i){let t=new Vm,e=Gm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new re,a=new re;function o(c){let h=0,m=0,u=0,g=0,_=0,y=0,p=0,f=0,T=0,C=0,A=0,w=0,b=0,d=0,S=0,D=0;c.sort(Wm);for(let N=0,G=c.length;N<G;N++){let L=c[N],B=L.color,H=L.intensity,$=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Xn?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*H,m+=B.g*H,u+=B.b*H;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=Q,n.sunShadowMap[_]=V;let gt=W.getViewportCount();for(let _t=0;_t<gt;_t++)n.sunShadowMatrix[y+_t]=W.getMatrix(_t),n.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=gt,_++}n.sun[g]=K,g++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=$,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[T]=K;let W=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,W.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[T]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[T]=Q,n.spotShadowMap[T]=V,d++}T++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[C]=K,C++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=V,n.pointShadowMatrix[f]=L.shadow.matrix,b++}n.point[f]=K,f++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(H),K.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[A]=K,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==T||R.rectAreaLength!==C||R.hemiLength!==A||R.numSunShadows!==_||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==d||R.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=p,n.spot.length=T,n.rectArea.length=C,n.point.length=f,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=p,R.pointLength=f,R.spotLength=T,R.rectAreaLength=C,R.hemiLength=A,R.numSunShadows=_,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=d,R.numSpotMaps=S,n.version=Hm++)}function l(c,h){let m=0,u=0,g=0,_=0,y=0,p=0,f=h.matrixWorldInverse;for(let T=0,C=c.length;T<C;T++){let A=c[T];if(A.isSunLight){let w=n.sun[m];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(f),m++}else if(A.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),u++}else if(A.isSpotLight){let w=n.spot[_];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),_++}else if(A.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(f),a.identity(),r.copy(A.matrixWorld),r.premultiply(f),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(A.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(f),g++}else if(A.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:n}}function ih(i){let t=new Xm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ih(i),t.set(s,[o])):r>=a.length?(o=new ih(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jm=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],$m=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],sh=new re,Ts=new k,Ko=new k;function Km(i,t,e){let n=new ii,s=new zt,r=new zt,a=new te,o=new Ar,l=new Er,c={},h=e.maxTextureSize,m={[Hn]:Ce,[Ce]:Hn,[xn]:xn},u=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Ym,fragmentShader:Zm}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new rn;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(_,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let f=this.type;this.render=function(b,d,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===jl&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ri),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let L=f!==this.type;L&&d.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=b.length;B<H;B++){let $=b[B],V=$.shadow;if(V===void 0){Pt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ni){if($.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Fe(s.x,s.y,{format:Xn,type:on,minFilter:ye,magFilter:ye,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Cn(s.x,s.y,Ze),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=mn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae}else $.isPointLight?(V.map=new Es(s.x),V.map.depthTexture=new hs(s.x,an)):(V.map=new Fe(s.x,s.y),V.map.depthTexture=new Cn(s.x,s.y,an)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=mn,this.type===ps?(V.map.depthTexture.compareFunction=W?Vo:ko,V.map.depthTexture.minFilter=ye,V.map.depthTexture.magFilter=ye):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ae,V.map.depthTexture.magFilter=ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,S);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let _t=0;_t<Q;_t++){let kt=V.getCamera(_t);if($.isPointLight){let Z=V.camera,ft=V.matrix,vt=$.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Ts.setFromMatrixPosition($.matrixWorld),Z.position.copy(Ts),Ko.copy(Z.position),Ko.add(Jm[_t]),Z.up.copy($m[_t]),Z.lookAt(Ko),Z.updateMatrixWorld(),ft.makeTranslation(-Ts.x,-Ts.y,-Ts.z),sh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(sh,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(V.map),i.clear());let Z=V.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(a)}n=V.getFrustum(_t),A(d,S,kt,$,gt,this.type)}V.isPointLightShadow!==!0&&this.type===Ni&&T(V,S),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(D,R,N)};function T(b,d){let S=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Fe(s.x,s.y,{format:Xn,type:on}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,S,u,y,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,S,g,y,null)}function C(b,d,S,D){let R=null,N=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let G=R.uuid,L=d.uuid,B=c[G];B===void 0&&(B={},c[G]=B);let H=B[L];H===void 0&&(H=R.clone(),B[L]=H,d.addEventListener("dispose",w)),R=H}if(R.visible=d.visible,R.wireframe=d.wireframe,D===Ni?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:m[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=S}return R}function A(b,d,S,D,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Ni)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=t.update(b),H=b.material;if(Array.isArray(H)){let $=B.groups;for(let V=0,K=$.length;V<K;V++){let W=$[V],Q=H[W.materialIndex];if(Q&&Q.visible){let gt=C(b,Q,D,N);b.onBeforeShadow(i,b,d,S,B,gt,W),i.renderBufferDirect(S,null,B,gt,b,W),b.onAfterShadow(i,b,d,S,B,gt,W)}}}else if(H.visible){let $=C(b,H,D,N);b.onBeforeShadow(i,b,d,S,B,$,null),i.renderBufferDirect(S,null,B,$,b,null),b.onAfterShadow(i,b,d,S,B,$,null)}}let L=b.children;for(let B=0,H=L.length;B<H;B++)A(L[B],d,S,D,R,N)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let D=c[S],R=b.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Qm(i,t){function e(){let E=!1,X=new te,tt=null,nt=new te(0,0,0,0);return{setMask:function(ct){tt!==ct&&!E&&(i.colorMask(ct,ct,ct,ct),tt=ct)},setLocked:function(ct){E=ct},setClear:function(ct,ht,Rt,et,Ut){Ut===!0&&(ct*=et,ht*=et,Rt*=et),X.set(ct,ht,Rt,et),nt.equals(X)===!1&&(i.clearColor(ct,ht,Rt,et),nt.copy(X))},reset:function(){E=!1,tt=null,nt.set(-1,0,0,0)}}}function n(){let E=!1,X=!1,tt=null,nt=null,ct=null;return{setReversed:function(ht){if(X!==ht){let Rt=t.get("EXT_clip_control");ht?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),X=ht;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(ht){ht?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ht){tt!==ht&&!E&&(i.depthMask(ht),tt=ht)},setFunc:function(ht){if(X&&(ht=Dc[ht]),nt!==ht){switch(ht){case ar:i.depthFunc(i.NEVER);break;case or:i.depthFunc(i.ALWAYS);break;case lr:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case cr:i.depthFunc(i.EQUAL);break;case hr:i.depthFunc(i.GEQUAL);break;case ur:i.depthFunc(i.GREATER);break;case dr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=ht}},setLocked:function(ht){E=ht},setClear:function(ht){ct!==ht&&(ct=ht,X&&(ht=1-ht),i.clearDepth(ht))},reset:function(){E=!1,tt=null,nt=null,ct=null,X=!1}}}function s(){let E=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null;return{setTest:function(bt){E||(bt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(bt){X!==bt&&!E&&(i.stencilMask(bt),X=bt)},setFunc:function(bt,ut,Ft){(tt!==bt||nt!==ut||ct!==Ft)&&(i.stencilFunc(bt,ut,Ft),tt=bt,nt=ut,ct=Ft)},setOp:function(bt,ut,Ft){(ht!==bt||Rt!==ut||et!==Ft)&&(i.stencilOp(bt,ut,Ft),ht=bt,Rt=ut,et=Ft)},setLocked:function(bt){E=bt},setClear:function(bt){Ut!==bt&&(i.clearStencil(bt),Ut=bt)},reset:function(){E=!1,X=null,tt=null,nt=null,ct=null,ht=null,Rt=null,et=null,Ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,_=[],y=null,p=!1,f=null,T=null,C=null,A=null,w=null,b=null,d=null,S=new Xt(0,0,0),D=0,R=!1,N=null,G=null,L=null,B=null,H=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let Q=null,gt={},_t=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Z=new te().fromArray(_t),ft=new te().fromArray(kt);function vt(E,X,tt,nt){let ct=new Uint8Array(4),ht=i.createTexture();i.bindTexture(E,ht),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<tt;Rt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(X+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return ht}let At={};At[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(wi),ne(!1),Je(go),pt(i.CULL_FACE),oe(ri);function pt(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function Nt(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function ce(E,X){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===X&&u[i.READ_FRAMEBUFFER]===X?!1:(i.bindFramebuffer(i.FRAMEBUFFER,X),u[i.DRAW_FRAMEBUFFER]=X,u[i.READ_FRAMEBUFFER]=X,!0):u[E]===X?!1:(i.bindFramebuffer(E,X),u[E]=X,!0)}function Et(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function Jt(E,X){let tt=_,nt=!1;if(E){tt=g.get(X),tt===void 0&&(tt=[],g.set(X,tt));let ct=E.textures;if(tt.length!==ct.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Rt=ct.length;ht<Rt;ht++)tt[ht]=i.COLOR_ATTACHMENT0+ht;tt.length=ct.length,nt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,nt=!0);nt&&i.drawBuffers(tt)}function ee(E){return y!==E?(i.useProgram(E),y=E,!0):!1}let Vt={[ai]:i.FUNC_ADD,[ec]:i.FUNC_SUBTRACT,[nc]:i.FUNC_REVERSE_SUBTRACT};Vt[ic]=i.MIN,Vt[sc]=i.MAX;let xe={[rc]:i.ZERO,[ac]:i.ONE,[oc]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[fc]:i.SRC_ALPHA_SATURATE,[uc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[hc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(E,X,tt,nt,ct,ht,Rt,et,Ut,bt){if(E===ri){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),E!==tc){if(E!==f||bt!==R){if((T!==ai||w!==ai)&&(i.blendEquation(i.FUNC_ADD),T=ai,w=ai),bt)switch(E){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",E);break}else switch(E){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",E);break}C=null,A=null,b=null,d=null,S.set(0,0,0),D=0,f=E,R=bt}return}ct=ct||X,ht=ht||tt,Rt=Rt||nt,(X!==T||ct!==w)&&(i.blendEquationSeparate(Vt[X],Vt[ct]),T=X,w=ct),(tt!==C||nt!==A||ht!==b||Rt!==d)&&(i.blendFuncSeparate(xe[tt],xe[nt],xe[ht],xe[Rt]),C=tt,A=nt,b=ht,d=Rt),(et.equals(S)===!1||Ut!==D)&&(i.blendColor(et.r,et.g,et.b,Ut),S.copy(et),D=Ut),f=E,R=!1}function ke(E,X){E.side===xn?Nt(i.CULL_FACE):pt(i.CULL_FACE);let tt=E.side===Ce;X&&(tt=!tt),ne(tt),E.blending===Ui&&E.transparent===!1?oe(ri):oe(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let nt=E.stencilWrite;o.setTest(nt),nt&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ie(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(E){N!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),N=E)}function Je(E){E!==Kl?(pt(i.CULL_FACE),E!==G&&(E===go?i.cullFace(i.BACK):E===Ql?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),G=E}function ve(E){E!==L&&(V&&i.lineWidth(E),L=E)}function Ie(E,X,tt){E?(pt(i.POLYGON_OFFSET_FILL),(B!==X||H!==tt)&&(B=X,H=tt,a.getReversed()&&(X=-X,tt=-tt),i.polygonOffset(X,tt))):Nt(i.POLYGON_OFFSET_FILL)}function Ve(E){E?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Ge(E){E===void 0&&(E=i.TEXTURE0+$-1),Q!==E&&(i.activeTexture(E),Q=E)}function P(E,X,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+$-1:tt=Q);let nt=gt[tt];nt===void 0&&(nt={type:void 0,texture:void 0},gt[tt]=nt),(nt.type!==E||nt.texture!==X)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(E,X||At[E]),nt.type=E,nt.texture=X)}function He(){let E=gt[Q];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function rt(){try{i.texSubImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function de(){try{i.texSubImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function M(){try{i.texStorage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function x(){try{i.texStorage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function U(){try{i.texImage2D(...arguments)}catch(E){Ct("WebGLState:",E)}}function j(){try{i.texImage3D(...arguments)}catch(E){Ct("WebGLState:",E)}}function J(E){return m[E]!==void 0?m[E]:i.getParameter(E)}function it(E,X){m[E]!==X&&(i.pixelStorei(E,X),m[E]=X)}function at(E){Z.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function q(E){ft.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),ft.copy(E))}function Y(E,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let nt=tt.get(E);nt===void 0&&(nt=i.getUniformBlockIndex(X,E.name),i.uniformBlockBinding(X,nt,nt),tt.set(E,nt))}function st(E,X,tt){let ct=c.get(X).get(E);l[ct]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,tt),l[ct]=tt)}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,gt={},u={},l={},g=new WeakMap,_=[],y=null,p=!1,f=null,T=null,C=null,A=null,w=null,b=null,d=null,S=new Xt(0,0,0),D=0,R=!1,N=null,G=null,L=null,B=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Nt,bindFramebuffer:ce,getBoundFramebuffer:Et,drawBuffers:Jt,useProgram:ee,setBlending:oe,setMaterial:ke,setFlipSided:ne,setCullFace:Je,setLineWidth:ve,setPolygonOffset:Ie,setScissorTest:Ve,activeTexture:Ge,bindTexture:P,unbindTexture:He,compressedTexImage2D:ie,compressedTexImage3D:se,texImage2D:U,texImage3D:j,pixelStorei:it,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:M,texStorage3D:x,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:wt,compressedTexSubImage3D:Dt,scissor:at,viewport:q,reset:xt}}function jm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,m=new Set,u,g=new WeakMap,_=new Set,y=new FinalizationRegistry(M=>_.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,x){return p?new OffscreenCanvas(M,x):ji("canvas")}function T(M,x,U){let j=1,J=Dt(M);if((J.width>U||J.height>U)&&(j=U/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let it=Math.floor(j*J.width),at=Math.floor(j*J.height);u===void 0&&(u=f(it,at));let q=x?f(it,at):u;return q.width=it,q.height=at,q.getContext("2d").drawImage(M,0,0,it,at),Pt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+it+"x"+at+")."),q}else return"data"in M&&Pt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),M;return M}function C(M){return M.type===Ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function A(M){i.generateMipmap(M)}function w(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(M,x,U,j,J,it=!1){if(M!==null){if(i[M]!==void 0)return i[M];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let at;j&&(at=t.get("EXT_texture_norm16"),at||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&at&&(q=at.R16_EXT),U===i.SHORT&&at&&(q=at.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),x===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&at&&(q=at.RG16_EXT),U===i.SHORT&&at&&(q=at.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&at&&(q=at.RGB16_EXT),U===i.SHORT&&at&&(q=at.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let Y=it?Ki:Ht.getTransfer(J);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=Y===Zt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&at&&(q=at.RGBA16_EXT),U===i.SHORT&&at&&(q=at.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function d(M,x){let U;return M?x===null||x===an||x===li?U=i.DEPTH24_STENCIL8:x===Ze?U=i.DEPTH32F_STENCIL8:x===Fi&&(U=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===an||x===li?U=i.DEPTH_COMPONENT24:x===Ze?U=i.DEPTH_COMPONENT32F:x===Fi&&(U=i.DEPTH_COMPONENT16),U}function S(M,x){return C(M)===!0||M.isFramebufferTexture&&M.minFilter!==ae&&M.minFilter!==ye?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function D(M){let x=new WeakRef(M);n.get(M).__ref=x,_.add(x),y.register(M,x,x)}function R(M){let x=n.get(M).__ref;x!==void 0&&(_.delete(x),y.unregister(x))}function N(M){L(M.target)}function G(M){B(M.target)}function L(M){M.removeEventListener("dispose",N),R(M),$(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&m.delete(M)}function B(M){M.removeEventListener("dispose",G),R(M),K(M)}function H(){for(let M of _){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):L(x))}_.clear(),m.clear()}function $(M){let x=n.get(M);if(x.__webglInit===void 0)return;let U=M.source,j=g.get(U);if(j){let J=j[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(M),Object.keys(j).length===0&&g.delete(U)}n.remove(M)}function V(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let U=M.source,j=g.get(U);delete j[x.__cacheKey],a.memory.textures--}function K(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=M.depthTexture;if(U&&U.renderTarget===M&&L(U),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let it=0;it<x.__webglFramebuffer[J].length;it++)i.deleteFramebuffer(x.__webglFramebuffer[J][it]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let j=M.textures;for(let J=0,it=j.length;J<it;J++){let at=n.get(j[J]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(j[J])}n.remove(M)}let W=0;function Q(){W=0}function gt(){return W}function _t(M){W=M}function kt(){let M=W;return M>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,M}function Z(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function ft(M,x){let U=n.get(M);if(M.isVideoTexture&&de(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&U.__version!==M.version){let j=M.image;if(j===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(U,M,x);return}}else M.isExternalTexture&&(U.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function vt(M,x){let U=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){oe(U,M,x);return}else M.isExternalTexture&&(U.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function At(M,x){let U=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){oe(U,M,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function pt(M,x){let U=n.get(M);if(M.version>0&&U.__version!==M.version){ke(U,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let Nt={[fr]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[pr]:i.MIRRORED_REPEAT},ce={[ae]:i.NEAREST,[Br]:i.NEAREST_MIPMAP_NEAREST,[Po]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[yc]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},Et={[Tc]:i.NEVER,[Go]:i.ALWAYS,[Ac]:i.LESS,[ko]:i.LEQUAL,[Ec]:i.EQUAL,[Vo]:i.GEQUAL,[wc]:i.GREATER,[Rc]:i.NOTEQUAL};function Jt(M,x){let U=x.magFilter,j=x.minFilter;if(x.type===Ze&&x.format!==mn&&x.format!==yn&&t.has("OES_texture_float_linear")===!1&&((U!==ae||j!==ae&&j!==Br)&&pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=ae,j=j!==ae&&j!==ye&&x.mipmaps.length>0?Br:ae),i.texParameteri(M,i.TEXTURE_WRAP_S,Nt[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Nt[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Nt[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ce[U]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ce[j]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ae||x.minFilter!==Po&&x.minFilter!==oi||x.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(M,x){let U=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",N),D(x));let j=x.source,J=g.get(j);J===void 0&&(J={},g.set(j,J));let it=Z(x);if(it!==M.__cacheKey){J[it]===void 0&&(J[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),J[it].usedTimes++;let at=J[M.__cacheKey];at!==void 0&&(J[M.__cacheKey].usedTimes--,at.usedTimes===0&&V(x)),M.__cacheKey=it,M.__webglTexture=J[it].texture}return U}function Vt(M,x,U){return Math.floor(Math.floor(M/U)/x)}function xe(M,x,U,j){let it=M.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,j,x.data);else{it.sort((xt,E)=>xt.start-E.start);let at=0;for(let xt=1;xt<it.length;xt++){let E=it[at],X=it[xt],tt=E.start+E.count,nt=Vt(X.start,x.width,4),ct=Vt(E.start,x.width,4);X.start<=tt+1&&nt===ct&&Vt(X.start+X.count-1,x.width,4)===nt?E.count=Math.max(E.count,X.start+X.count-E.start):(++at,it[at]=X)}it.length=at+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),st=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let xt=0,E=it.length;xt<E;xt++){let X=it[xt],tt=Math.floor(X.start/4),nt=Math.ceil(X.count/4),ct=tt%x.width,ht=Math.floor(tt/x.width),Rt=nt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht),e.texSubImage2D(i.TEXTURE_2D,0,ct,ht,Rt,et,U,j,x.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,st)}}function oe(M,x,U){let j=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=i.TEXTURE_3D);let J=ee(M,x),it=x.source;e.bindTexture(j,M.__webglTexture,i.TEXTURE0+U);let at=n.get(it);if(it.version!==at.__version||J===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let et=Ht.getPrimaries(Ht.workingColorSpace),Ut=x.colorSpace===Pn?null:Ht.getPrimaries(x.colorSpace),bt=x.colorSpace===Pn||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Y=T(x.image,!1,s.maxTextureSize);Y=wt(x,Y);let st=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),E=b(x.internalFormat,st,xt,x.normalized,x.colorSpace,x.isVideoTexture);Jt(j,x);let X,tt=x.mipmaps,nt=x.isVideoTexture!==!0,ct=at.__version===void 0||J===!0,ht=it.dataReady,Rt=S(x,Y);if(x.isDepthTexture)E=d(x.format===yn,x.type),ct&&(nt?e.texStorage2D(i.TEXTURE_2D,1,E,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,E,Y.width,Y.height,0,st,xt,null));else if(x.isDataTexture)if(tt.length>0){nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,E,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,E,X.width,X.height,0,st,xt,X.data);x.generateMipmaps=!1}else nt?(ct&&e.texStorage2D(i.TEXTURE_2D,Rt,E,Y.width,Y.height),ht&&xe(x,Y,st,xt)):e.texImage2D(i.TEXTURE_2D,0,E,Y.width,Y.height,0,st,xt,Y.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){nt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,E,tt[0].width,tt[0].height,Y.depth);for(let et=0,Ut=tt.length;et<Ut;et++)if(X=tt[et],x.format!==ln)if(st!==null)if(nt){if(ht)if(x.layerUpdates.size>0){let bt=Jo(X.width,X.height,x.format,x.type);for(let ut of x.layerUpdates){let Ft=X.data.subarray(ut*bt/X.data.BYTES_PER_ELEMENT,(ut+1)*bt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ut,X.width,X.height,1,st,Ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,E,X.width,X.height,Y.depth,0,X.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,xt,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,E,X.width,X.height,Y.depth,0,st,xt,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{nt&&ct&&e.texStorage2D(i.TEXTURE_2D,Rt,E,tt[0].width,tt[0].height);for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],x.format!==ln?st!==null?nt?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(i.TEXTURE_2D,et,E,X.width,X.height,0,X.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,X.width,X.height,st,xt,X.data):e.texImage2D(i.TEXTURE_2D,et,E,X.width,X.height,0,st,xt,X.data)}else if(x.isDataArrayTexture)if(nt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,E,Y.width,Y.height,Y.depth),ht)if(x.layerUpdates.size>0){let et=Jo(Y.width,Y.height,x.format,x.type);for(let Ut of x.layerUpdates){let bt=Y.data.subarray(Ut*et/Y.data.BYTES_PER_ELEMENT,(Ut+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,Y.width,Y.height,1,st,xt,bt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,E,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isData3DTexture)nt?(ct&&e.texStorage3D(i.TEXTURE_3D,Rt,E,Y.width,Y.height,Y.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,xt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,E,Y.width,Y.height,Y.depth,0,st,xt,Y.data);else if(x.isFramebufferTexture){if(ct)if(nt)e.texStorage2D(i.TEXTURE_2D,Rt,E,Y.width,Y.height);else{let et=Y.width,Ut=Y.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,E,et,Ut,0,st,xt,null),et>>=1,Ut>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),m.add(x),et.onpaint=Ft=>{let he=Ft.changedElements;for(let $e of m)he.includes($e.image)&&($e.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Y)}catch(Ft){if(Ft.name!=="InvalidStateError")throw Ft;et.requestPaint();return}let bt=Math.ceil(Ut.width),ut=Math.ceil(Ut.height);if(bt===0||ut===0)return;(ct||M.__width!==bt||M.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=bt,M.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:bt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(nt&&ct){let et=Dt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,E,et.width,et.height)}for(let et=0,Ut=tt.length;et<Ut;et++)X=tt[et],nt?ht&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,st,xt,X):e.texImage2D(i.TEXTURE_2D,et,E,st,xt,X);x.generateMipmaps=!1}else if(nt){if(ct){let et=Dt(Y);e.texStorage2D(i.TEXTURE_2D,Rt,E,et.width,et.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,xt,Y)}else e.texImage2D(i.TEXTURE_2D,0,E,st,xt,Y);C(x)&&x.mipmapsAutoUpdate===!0&&A(j),at.__version=it.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ke(M,x,U){if(x.image.length!==6)return;let j=ee(M,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+U);let it=n.get(J);if(J.version!==it.__version||j===!0){e.activeTexture(i.TEXTURE0+U);let at=Ht.getPrimaries(Ht.workingColorSpace),q=x.colorSpace===Pn?null:Ht.getPrimaries(x.colorSpace),Y=x.colorSpace===Pn||at===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,E=[];for(let ut=0;ut<6;ut++)!st&&!xt?E[ut]=T(x.image[ut],!0,s.maxCubemapSize):E[ut]=xt?x.image[ut].image:x.image[ut],E[ut]=wt(x,E[ut]);let X=E[0],tt=r.convert(x.format,x.colorSpace),nt=r.convert(x.type),ct=b(x.internalFormat,tt,nt,x.normalized,x.colorSpace),ht=x.isVideoTexture!==!0,Rt=it.__version===void 0||j===!0,et=J.dataReady,Ut=S(x,X);Jt(i.TEXTURE_CUBE_MAP,x);let bt;if(x.isDepthTexture){if(ct=d(x.format===yn,x.type),Rt)if(ht)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,X.width,X.height,0,tt,nt,null)}else if(st){ht&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,X.width,X.height);for(let ut=0;ut<6;ut++){bt=E[ut].mipmaps;for(let Ft=0;Ft<bt.length;Ft++){let he=bt[Ft];x.format!==ln?tt!==null?ht?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,he.width,he.height,tt,he.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,he.width,he.height,0,he.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,0,0,he.width,he.height,tt,nt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft,ct,he.width,he.height,0,tt,nt,he.data)}}}else{if(bt=x.mipmaps,ht&&Rt){bt.length>0&&Ut++;let ut=Dt(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,E[ut].width,E[ut].height,tt,nt,E[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,E[ut].width,E[ut].height,0,tt,nt,E[ut].data);for(let Ft=0;Ft<bt.length;Ft++){let $e=bt[Ft].image[ut].image;ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,$e.width,$e.height,tt,nt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,$e.width,$e.height,0,tt,nt,$e.data)}}else{ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,tt,nt,E[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,tt,nt,E[ut]);for(let Ft=0;Ft<bt.length;Ft++){let he=bt[Ft];ht?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,0,0,tt,nt,he.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ft+1,ct,tt,nt,he.image[ut])}}}C(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),it.__version=J.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function ne(M,x,U,j,J,it){let at=r.convert(U.format,U.colorSpace),q=r.convert(U.type),Y=b(U.internalFormat,at,q,U.normalized,U.colorSpace),st=n.get(x),xt=n.get(U);if(xt.__renderTarget=x,!st.__hasExternalTextures){let E=Math.max(1,x.width>>it),X=Math.max(1,x.height>>it);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,it,Y,E,X,x.depth,0,at,q,null):e.texImage2D(J,it,Y,E,X,0,at,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,xt.__webglTexture,0,se(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(M,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let j=x.depthTexture,J=j&&j.isDepthTexture?j.type:null,it=d(x.stencilBuffer,J),at=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),it,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),it,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,it,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,M)}else{let j=x.textures;for(let J=0;J<j.length;J++){let it=j[J],at=r.convert(it.format,it.colorSpace),q=r.convert(it.type),Y=b(it.internalFormat,at,q,it.normalized,it.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(x),Y,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(x),Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(M,x,U){let j=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(x.depthTexture);J.__renderTarget=x;let it=j?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||it.width!==x.width||it.height!==x.height)&&(it.width=x.width,it.height=x.height,x.depthTexture.needsUpdate=!0),j?pt(x.depthTexture,0):ft(x.depthTexture,0);let at=J.__webglTexture,q=se(x),Y=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,st=x.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===mn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else if(x.depthTexture.format===yn)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,Y,at,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,st,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(M){let x=n.get(M),U=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let j=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=j}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let j=0;j<6;j++)ve(x.__webglFramebuffer[j],M,j);else M.texture.mipmaps.length>0?ve(x.__webglFramebuffer[0],M,0):ve(x.__webglFramebuffer,M,0);else if(U){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=i.createRenderbuffer(),Je(x.__webglDepthbuffer[j],M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Je(x.__webglDepthbuffer,M,!1);else{let J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(M,x,U){let j=n.get(M);x!==void 0&&ne(j.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ie(M)}function Ge(M){let x=M.texture,U=n.get(M),j=n.get(x);M.addEventListener("dispose",G),D(M);let J=M.textures,it=M.isWebGLCubeRenderTarget===!0,at=J.length>1;if(at||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=x.version,a.memory.textures++),it){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<x.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(at)for(let q=0,Y=J.length;q<Y;q++){let st=n.get(J[q]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&rt(M)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let st=r.convert(Y.format,Y.colorSpace),xt=r.convert(Y.type),E=b(Y.internalFormat,st,xt,Y.normalized,Y.colorSpace,M.isXRRenderTarget===!0),X=se(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,E,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(U.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ne(U.__webglFramebuffer[q][Y],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else ne(U.__webglFramebuffer[q],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);C(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(at){for(let q=0,Y=J.length;q<Y;q++){let st=J[q],xt=n.get(st),E=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(E=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(E,xt.__webglTexture),Jt(E,st),ne(U.__webglFramebuffer,M,st,i.COLOR_ATTACHMENT0+q,E,0),C(st)&&A(E)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(q=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,j.__webglTexture),Jt(q,x),x.mipmaps.length>0)for(let Y=0;Y<x.mipmaps.length;Y++)ne(U.__webglFramebuffer[Y],M,x,i.COLOR_ATTACHMENT0,q,Y);else ne(U.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,q,0);C(x)?A(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&Ie(M)}function P(M){let x=M.textures;for(let U=0,j=x.length;U<j;U++){let J=x[U];if(C(J)&&J.mipmapsAutoUpdate===!0){let it=w(M),at=n.get(J).__webglTexture;e.bindTexture(it,at),A(it),e.unbindTexture()}}}let He=[];function ie(M){if(M.samples>0){if(rt(M)===!1){let x=M.textures,U=M.width,j=M.height,J=i.COLOR_BUFFER_BIT,it=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(M),q=x.length>1;if(q)for(let st=0;st<x.length;st++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let st=0;st<x.length;st++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,U,j,0,0,U,j,J,i.NEAREST),l===!0&&(He.length=0,He.push(i.COLOR_ATTACHMENT0+st),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&He.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let st=0;st<x.length;st++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,at.__webglColorRenderbuffer[st]);let xt=n.get(x[st]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function se(M){return Math.min(s.maxSamples,M.samples)}function rt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function de(M){let x=a.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function wt(M,x){let U=M.colorSpace,j=M.format,J=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||U!==$i&&U!==Pn&&(Ht.getTransfer(U)===Zt?(j!==ln||J!==ze)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",U)),x}function Dt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Q,this.getTextureUnits=gt,this.setTextureUnits=_t,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=pt,this.rebindTextures=Ve,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=rt,this.dispose=H}function tg(i,t){function e(n,s=Pn){let r,a=Ht.getTransfer(s);if(n===ze)return i.UNSIGNED_BYTE;if(n===kr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===No)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lo)return i.BYTE;if(n===Do)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===zr)return i.INT;if(n===an)return i.UNSIGNED_INT;if(n===Ze)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Fo)return i.ALPHA;if(n===Oo)return i.RGB;if(n===ln)return i.RGBA;if(n===mn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===Gr)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Hr)return i.RG_INTEGER;if(n===Wr)return i.RGBA_INTEGER;if(n===_s||n===xs||n===vs||n===ys)if(a===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===qr||n===Yr||n===Zr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jr||n===$r||n===Kr||n===Qr||n===jr||n===Ms||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jr||n===$r)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kr)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qr)return r.COMPRESSED_R11_EAC;if(n===jr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ms)return r.COMPRESSED_RG11_EAC;if(n===ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===la)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ca)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===_a)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===va||n===Ss||n===ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ss)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ng=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oe({vertexShader:eg,fragmentShader:ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,_=null,y=typeof XRWebGLBinding<"u",p=new rl,f={},T=e.getContextAttributes(),C=null,A=null,w=[],b=[],d=new zt,S=null,D=null,R=new Ne;R.viewport=new te;let N=new Ne;N.viewport=new te;let G=[R,N],L=new Or,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=w[Z];return ft===void 0&&(ft=new Ii,w[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=w[Z];return ft===void 0&&(ft=new Ii,w[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=w[Z];return ft===void 0&&(ft=new Ii,w[Z]=ft),ft.getHandSpace()};function $(Z){let ft=b.indexOf(Z.inputSource);if(ft===-1)return;let vt=w[ft];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<w.length;Z++){let ft=b[Z];ft!==null&&(b[Z]=null,w[Z].disconnect(ft))}B=null,H=null,p.reset();for(let Z in f)delete f[Z];if(t.setRenderTarget(C),g=null,u=null,m=null,s=null,A=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(d.width,d.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),T.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,pt=null;T.depth&&(pt=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=T.stencil?yn:mn,At=T.stencil?li:an);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Fe(u.textureWidth,u.textureHeight,{format:ln,type:ze,depthTexture:new Cn(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new Fe(g.framebufferWidth,g.framebufferHeight,{format:ln,type:ze,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let ft=0;ft<Z.removed.length;ft++){let vt=Z.removed[ft],At=b.indexOf(vt);At>=0&&(b[At]=null,w[At].disconnect(vt))}for(let ft=0;ft<Z.added.length;ft++){let vt=Z.added[ft],At=b.indexOf(vt);if(At===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=b.length){b.push(vt),At=Nt;break}else if(b[Nt]===null){b[Nt]=vt,At=Nt;break}if(At===-1)break}let pt=w[At];pt&&pt.connect(vt)}}function W(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,vt=Z.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),L.near=N.near=R.near=ft,L.far=N.far=R.far=vt,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let At=Z.parent,pt=L.cameras;W(L,At);for(let Nt=0;Nt<pt.length;Nt++)W(pt[Nt],At);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,At)};function Q(Z,ft,vt){vt===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return f[Z]};let gt=null;function _t(Z,ft){if(h=ft.getViewerPose(c||a),_=ft,h!==null){let vt=h.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let At=!1;vt.length!==L.cameras.length&&(L.cameras.length=0,At=!0);for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et],ee=null;if(g!==null)ee=g.getViewport(Jt);else{let xe=m.getViewSubImage(u,Jt);ee=xe.viewport,Et===0&&(t.setRenderTargetTextures(A,xe.colorTexture,xe.depthStencilTexture),t.setRenderTarget(A))}let Vt=G[Et];Vt===void 0&&(Vt=new Ne,Vt.layers.enable(Et),Vt.viewport=new te,G[Et]=Vt),Vt.matrix.fromArray(Jt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Jt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ee.x,ee.y,ee.width,ee.height),Et===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),At===!0&&L.cameras.push(Vt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Et=m.getDepthInformation(vt[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,s.renderState)}if(pt&&pt.includes("camera-access")&&y){t.state.unbindTexture(),m=n.getBinding();for(let Et=0;Et<vt.length;Et++){let Jt=vt[Et].camera;if(Jt){let ee=f[Jt];ee||(ee=new us,f[Jt]=ee);let Vt=m.getCameraImage(Jt);ee.sourceTexture=Vt}}}}for(let vt=0;vt<w.length;vt++){let At=b[vt],pt=w[vt];At!==null&&pt!==void 0&&pt.update(At,ft,c||a)}gt&&gt(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let kt=new rh;kt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},ig=new re,mh=new Lt;mh.set(-1,0,0,0,1,0,0,0,1);function sg(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,qo(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,T,C,A){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),m(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),u(p,f),f.isMeshPhysicalMaterial&&g(p,f,A)):f.isMeshMatcapMaterial?(r(p,f),_(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),y(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,T,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ce&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ce&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let T=t.get(f),C=T.envMap,A=T.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(mh),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,T,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*T,p.scale.value=C*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function m(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function g(p,f,T){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ce&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){let T=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rg(i,t,e,n){let s={},r={};function a(T,C){let A=C.program;n.uniformBlockBinding(T,A,s[T.id])}function o(T,C){let A=s[T.id];A===void 0&&(_(T),A=l(T),s[T.id]=A,T.addEventListener("dispose",p));let w=C.program;n.updateUBOMapping(T,w);let b=t.render.frame;r[T.id]!==b&&(c(T),r[T.id]=b)}function l(T){let C=i.createBuffer(),A=T.__size,w=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(T){let C=s[T.id],A=T.uniforms,w=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,d=A.length;b<d;b++){let S=A[b];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)h(S[D],b,D,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,C,A,w){if(u(T,C,A,w)===!0){let b=T.__offset,d=T.value;if(Array.isArray(d)){let S=0;for(let D=0;D<d.length;D++){let R=d[D],N=y(R,!0);m(R,T.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,T.__data)}}function m(T,C,A){typeof T=="number"||typeof T=="boolean"?C[A]=T:T.isMatrix3?(C[A]=T.elements[0],C[A+1]=T.elements[1],C[A+2]=T.elements[2],C[A+3]=0,C[A+4]=T.elements[3],C[A+5]=T.elements[4],C[A+6]=T.elements[5],C[A+7]=0,C[A+8]=T.elements[6],C[A+9]=T.elements[7],C[A+10]=T.elements[8],C[A+11]=0):ArrayBuffer.isView(T)?C.set(T.subarray(0,C.length-A),A):T.toArray(C,A)}function u(T,C,A,w){let b=T.value,d=C+"_"+A;if(Array.isArray(b)){w[d]===void 0&&(w[d]=[]);let S=w[d],D=!1;for(let R=0;R<b.length;R++)g(b[R],S,R)===!0&&(D=!0);return D}return g(b,w,d)}function g(T,C,A){if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:ArrayBuffer.isView(T)?C[A]=T.slice():C[A]=T.clone(),!0;{let w=C[A];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return C[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(w.equals(T)===!1)return w.copy(T),!0}}return!1}function _(T){let C=T.uniforms,A=0,w=16;for(let d=0,S=C.length;d<S;d++){let D=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,N=D.length;R<N;R++){let G=D[R],L=Array.isArray(G.value)?G.value:[G.value],B=Array.isArray(C[d])||Array.isArray(G.value),H=A;for(let V=0,K=L.length;V<K;V++){let W=L[V],Q=y(W,B),gt=A%w,_t=gt%Q.boundary,kt=gt+_t;A+=_t,kt!==0&&w-kt<Q.storage&&(A+=w-kt),V===0&&(H=A),A+=Q.storage}let $=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new $((A-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let b=A%w;return b>0&&(A+=w-b),T.__size=A,T.__cache={},this}function y(T,C){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",T),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(T){let C=T.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:f}}var ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function og(){return Mn===null&&(Mn=new Mr(ag,16,16,Xn,on),Mn.name="DFG_LUT",Mn.minFilter=ye,Mn.magFilter=ye,Mn.wrapS=fn,Mn.wrapT=fn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var wa=class{constructor(t={}){let{canvas:e=Ic(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=ze}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=g,p=new Set([Wr,Hr,Gr]),f=new Set([ze,an,Fi,li,kr,Vr]),T=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,d=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,L=null,B=null,H=null;this._outputColorSpace=De;let $=0,V=0,K=null,W=-1,Q=null,gt=new te,_t=new te,kt=null,Z=new Xt(0),ft=0,vt=e.width,At=e.height,pt=1,Nt=null,ce=null,Et=new te(0,0,vt,At),Jt=new te(0,0,vt,At),ee=!1,Vt=new ii,xe=new Sr,oe=!1,ke=!1,ne=new re,Je=new k,ve=new te,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Ge(){return K===null?pt:1}let P=n;function He(v,I){return e.getContext(v,I)}let ie,se,rt,de,wt,Dt,M,x,U,j,J,it,at,q,Y,st,xt,E,X,tt,nt,ct,ht;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),P===null){let I="webgl2";if(P=He(I,v),P===null)throw He(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(v){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Ct("WebGLRenderer: "+v.message),v}function Rt(){ie=new xp(P),ie.init(),nt=new tg(P,ie),se=new op(P,ie,t,nt),rt=new Qm(P,ie),se.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),L=P.createFramebuffer(),B=P.createFramebuffer(),H=P.createFramebuffer(),de=new Mp(P),wt=new Bm,Dt=new jm(P,ie,rt,wt,se,nt,de),M=new _p(R),x=new vu(P),ct=new rp(P,x),U=new vp(P,x,de,ct),j=new bp(P,U,x,ct,de),E=new Sp(P,se,Dt),Y=new lp(wt),J=new Om(R,M,ie,se,ct,Y),it=new sg(R,wt),at=new km,q=new qm(ie),xt=new sp(R,M,rt,j,_,l),st=new Km(R,j,se),ht=new rg(P,de,se,rt),X=new ap(P,ie,de),tt=new yp(P,ie,de),de.programs=J.programs,R.capabilities=se,R.extensions=ie,R.properties=wt,R.renderLists=at,R.shadowMap=st,R.state=rt,R.info=de}y!==ze&&(D=new Ap(y,e.width,e.height,o,s,r));let et=new al(R,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=ie.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ie.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(v){v===void 0||v===pt||(pt=v,this.setSize(vt,At,!1))},this.getSize=function(v){return v.set(vt,At)},this.setSize=function(v,I,z=!0){if(et.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=v,At=I,e.width=Math.floor(v*pt),e.height=Math.floor(I*pt),z===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(vt*pt,At*pt).floor()},this.setDrawingBufferSize=function(v,I,z){vt=v,At=I,pt=z,e.width=Math.floor(v*z),e.height=Math.floor(I*z),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(y===ze){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(gt)},this.getViewport=function(v){return v.copy(Et)},this.setViewport=function(v,I,z,F){v.isVector4?Et.set(v.x,v.y,v.z,v.w):Et.set(v,I,z,F),rt.viewport(gt.copy(Et).multiplyScalar(Ge()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,I,z,F){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,I,z,F),rt.scissor(_t.copy(Jt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(v){rt.setScissorTest(ee=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){ce=v},this.getClearColor=function(v){return v.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,z=!0){let F=0;if(v){let O=!1;if(K!==null){let ot=K.texture.format;O=p.has(ot)}if(O){let ot=K.texture.type,yt=f.has(ot),lt=xt.getClearColor(),mt=xt.getClearAlpha(),Tt=lt.r,It=lt.g,Gt=lt.b;yt?(T[0]=Tt,T[1]=It,T[2]=Gt,T[3]=mt,P.clearBufferuiv(P.COLOR,0,T)):(C[0]=Tt,C[1]=It,C[2]=Gt,C[3]=mt,P.clearBufferiv(P.COLOR,0,C))}else F|=P.COLOR_BUFFER_BIT}I&&(F|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),G=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),xt.dispose(),at.dispose(),q.dispose(),Dt.dispose(),wt.dispose(),M.dispose(),j.dispose(),U.dispose(),ct.dispose(),ht.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",ml),et.removeEventListener("sessionend",gl),Yn.stop()};function Ut(v){v.preventDefault(),Wo("WebGLRenderer: Context Lost."),N=!0}function bt(){Wo("WebGLRenderer: Context Restored."),N=!1;let v=de.autoReset,I=st.enabled,z=st.autoUpdate,F=st.needsUpdate,O=st.type;Rt(),de.autoReset=v,st.enabled=I,st.autoUpdate=z,st.needsUpdate=F,st.type=O}function ut(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ft(v){let I=v.target;I.removeEventListener("dispose",Ft),he(I)}function he(v){$e(v),wt.remove(v)}function $e(v){let I=wt.get(v).programs;I!==void 0&&(I.forEach(function(z){J.releaseProgram(z)}),(v.isShaderMaterial||v.isNodeMaterial)&&J.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,z,F,O,ot){I===null&&(I=Ie);let yt=O.isMesh&&O.matrixWorld.determinantAffine()<0,lt=Ih(v,I,z,F,O);rt.setMaterial(F,yt);let mt=z.index,Tt=1;if(F.wireframe===!0){if(mt=U.getWireframeAttribute(z),mt===void 0)return;Tt=2}let It=z.drawRange,Gt=z.attributes.position,St=It.start*Tt,Bt=(It.start+It.count)*Tt;ot!==null&&(St=Math.max(St,ot.start*Tt),Bt=Math.min(Bt,(ot.start+ot.count)*Tt)),mt!==null?(St=Math.max(St,0),Bt=Math.min(Bt,mt.count)):Gt!=null&&(St=Math.max(St,0),Bt=Math.min(Bt,Gt.count));let le=Bt-St;if(le<0||le===1/0)return;ct.setup(O,F,lt,z,mt);let Kt,$t=X;if(mt!==null&&(Kt=x.get(mt),$t=tt,$t.setIndex(Kt)),O.isMesh)F.wireframe===!0?(rt.setLineWidth(F.wireframeLinewidth*Ge()),$t.setMode(P.LINES)):$t.setMode(P.TRIANGLES);else if(O.isLine){let Me=F.linewidth;Me===void 0&&(Me=1),rt.setLineWidth(Me*Ge()),O.isLineSegments?$t.setMode(P.LINES):O.isLineLoop?$t.setMode(P.LINE_LOOP):$t.setMode(P.LINE_STRIP)}else O.isPoints?$t.setMode(P.POINTS):O.isSprite&&$t.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))$t.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Me=O._multiDrawStarts,Mt=O._multiDrawCounts,we=O._multiDrawCount,Yt=mt?x.get(mt).bytesPerElement:1,Zn=wt.get(F).currentProgram.getUniforms();for(let Se=0;Se<we;Se++)Zn.setValue(P,"_gl_DrawID",Se),$t.render(Me[Se]/Yt,Mt[Se])}else if(O.isInstancedMesh)$t.renderInstances(St,le,O.count);else if(z.isInstancedBufferGeometry){let Me=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Mt=Math.min(z.instanceCount,Me);$t.renderInstances(St,le,Mt)}else $t.render(St,le)};function pl(v,I,z,F){G!==null&&v.isNodeMaterial&&G.setObject(F,v),oe===!0&&Y.setState(v,z,!1),v.transparent===!0&&v.side===xn&&v.forceSinglePass===!1?(v.side=Ce,v.needsUpdate=!0,Wi(v,I,F),v.side=Hn,v.needsUpdate=!0,Wi(v,I,F),v.side=xn):Wi(v,I,F)}this.compile=function(v,I,z=null){z===null&&(z=v),G!==null&&G.renderStart(v,I,z),b=q.get(z),b.init(I),S.push(b),z.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(b.pushLight(O),O.castShadow&&b.pushShadow(O))}),v!==z&&v.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(b.pushLight(O),O.castShadow&&b.pushShadow(O))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),ke=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,ke),oe===!0&&Y.setGlobalState(this.clippingPlanes,I),G!==null&&st.render(b.state.shadowsArray,z,I);let F=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ot=O.material;if(ot)if(Array.isArray(ot))for(let yt=0;yt<ot.length;yt++){let lt=ot[yt];pl(lt,z,I,O),F.add(lt)}else pl(ot,z,I,O),F.add(ot)}),b=S.pop(),G!==null&&G.renderEnd(),F},this.compileAsync=function(v,I,z=null){let F=this.compile(v,I,z);return new Promise(O=>{function ot(){if(F.forEach(function(yt){let mt=wt.get(yt).currentProgram;(mt===void 0||mt.isReady())&&F.delete(yt)}),F.size===0){O(v);return}setTimeout(ot,10)}ie.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Oa=null;function Rh(v){Oa&&Oa(v)}function ml(){Yn.stop()}function gl(){Yn.start()}let Yn=new rh;Yn.setAnimationLoop(Rh),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(v){Oa=v,et.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},et.addEventListener("sessionstart",ml),et.addEventListener("sessionend",gl),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(v,I);let z=et.enabled===!0&&et.isPresenting===!0,F=D!==null&&(K===null||z)&&D.begin(R,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(I),I=et.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,K),b=q.get(v,S.length),b.init(I),b.state.textureUnits=Dt.getTextureUnits(),S.push(b),ne.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?xe.setFromArrayCamera(I):Vt.setFromProjectionMatrix(ne,Xe,I.reversedDepth),ke=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,ke),w=at.get(v,d.length),w.init(),d.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&Ba(yt,I,-1/0,R.sortObjects)}Ba(v,I,0,R.sortObjects),w.finish(),G!==null&&G.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Nt,ce),Ve=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ve&&xt.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Y.beginShadows();let O=b.state.shadowsArray;if(st.render(O,v,I),oe===!0&&Y.endShadows(),(F&&D.hasRenderPass())===!1){let yt=w.opaque,lt=w.transmissive;if(b.setupLights(),I.isArrayCamera){let mt=I.cameras;if(lt.length>0)for(let Tt=0,It=mt.length;Tt<It;Tt++){let Gt=mt[Tt];xl(yt,lt,v,Gt)}Ve&&xt.render(v);for(let Tt=0,It=mt.length;Tt<It;Tt++){let Gt=mt[Tt];_l(w,v,Gt,Gt.viewport)}}else lt.length>0&&xl(yt,lt,v,I),Ve&&xt.render(v),_l(w,v,I)}K!==null&&V===0&&(Dt.updateMultisampleRenderTarget(K),Dt.updateRenderTargetMipmap(K)),F&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),ct.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Dt.setTextureUnits(b.state.textureUnits),oe===!0&&Y.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,G!==null&&G.renderEnd()};function Ba(v,I,z,F){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let yt=I.isArrayCamera?xe:Vt;if(!v.frustumCulled||v.intersectsFrustum(yt)){F&&ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ne);let lt=j.update(v),mt=v.material;mt.visible&&w.push(v,lt,mt,z,ve.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let yt=I.isArrayCamera?xe:Vt;if(!v.frustumCulled||v.intersectsFrustum(yt)){let lt=j.update(v),mt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ve.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),ve.copy(lt.boundingSphere.center)),ve.applyMatrix4(v.matrixWorld).applyMatrix4(ne)),Array.isArray(mt)){let Tt=lt.groups;for(let It=0,Gt=Tt.length;It<Gt;It++){let St=Tt[It],Bt=mt[St.materialIndex];Bt&&Bt.visible&&w.push(v,lt,Bt,z,ve.z,St,I)}}else mt.visible&&w.push(v,lt,mt,z,ve.z,null,I)}}}let ot=v.children;for(let yt=0,lt=ot.length;yt<lt;yt++)Ba(ot[yt],I,z,F)}function _l(v,I,z,F){let{opaque:O,transmissive:ot,transparent:yt}=v;b.setupLightsView(z),oe===!0&&Y.setGlobalState(R.clippingPlanes,z),F&&rt.viewport(gt.copy(F)),O.length>0&&Cs(O,I,z),ot.length>0&&Cs(ot,I,z),yt.length>0&&Cs(yt,I,z),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function xl(v,I,z,F){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[F.id]===void 0){let St=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[F.id]=new Fe(1,1,{generateMipmaps:!0,type:St?on:ze,minFilter:oi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let ot=b.state.transmissionRenderTarget[F.id],yt=F.viewport||gt;ot.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let lt=R.getRenderTarget(),mt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ot),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),Ve&&xt.render(z);let It=R.toneMapping;R.toneMapping=vn;let Gt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),b.setupLightsView(F),oe===!0&&Y.setGlobalState(R.clippingPlanes,F),Cs(v,z,F),Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot),ie.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Bt=0,le=I.length;Bt<le;Bt++){let Kt=I[Bt],{object:$t,geometry:Me,material:Mt,group:we}=Kt;if(Mt.side===xn&&$t.layers.test(F.layers)){let Yt=Mt.side;Mt.side=Ce,Mt.needsUpdate=!0,vl($t,z,F,Me,Mt,we),Mt.side=Yt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Dt.updateMultisampleRenderTarget(ot),Dt.updateRenderTargetMipmap(ot))}R.setRenderTarget(lt,mt,Tt),R.setClearColor(Z,ft),Gt!==void 0&&(F.viewport=Gt),R.toneMapping=It}function Cs(v,I,z){let F=I.isScene===!0?I.overrideMaterial:null;for(let O=0,ot=v.length;O<ot;O++){let yt=v[O],{object:lt,geometry:mt,group:Tt}=yt,It=yt.material;It.allowOverride===!0&&F!==null&&(It=F),lt.layers.test(z.layers)&&vl(lt,I,z,mt,It,Tt)}}function vl(v,I,z,F,O,ot){G!==null&&O.isNodeMaterial&&G.setObject(v,O),v.onBeforeRender(R,I,z,F,O,ot),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(R,I,z,F,v,ot),O.transparent===!0&&O.side===xn&&O.forceSinglePass===!1?(O.side=Ce,O.needsUpdate=!0,R.renderBufferDirect(z,I,F,O,v,ot),O.side=Hn,O.needsUpdate=!0,R.renderBufferDirect(z,I,F,O,v,ot),O.side=xn):R.renderBufferDirect(z,I,F,O,v,ot),v.onAfterRender(R,I,z,F,O,ot)}function yl(v){let I=0;for(let z of v)z.texture!==null&&I++;return I}function Wi(v,I,z){I.isScene!==!0&&(I=Ie);let F=wt.get(v),O=b.state.lights,ot=b.state.shadowsArray,yt=O.state.version,lt=J.getParameters(v,O.state,ot,I,z,b.state.lightProbeGridArray),mt=J.getProgramCacheKey(lt),Tt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let It=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=M.get(v.envMap||F.environment,It),F.envMapRotation=F.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Ft),Tt=new Map,F.programs=Tt,F.programVariants=new Map);let Gt=Tt.get(mt);if(Gt!==void 0){if(F.currentProgram===Gt&&F.lightsStateVersion===yt)return Sl(v,lt),Gt}else lt.uniforms=J.getUniforms(v),G!==null&&v.isNodeMaterial&&G.build(v,z,lt),v.onBeforeCompile(lt,R),Gt=J.acquireProgram(lt,mt),Tt.set(mt,Gt),F.uniforms=lt.uniforms;let St=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(St.clippingPlanes=Y.uniform),Sl(v,lt),F.needsLights=Lh(v),F.lightsStateVersion=yt,F.needsLights&&(St.ambientLightColor.value=O.state.ambient,St.sunLights.value=O.state.sun,St.sunLightShadows.value=O.state.sunShadow,St.directionalLights.value=O.state.directional,St.directionalLightShadows.value=O.state.directionalShadow,St.spotLights.value=O.state.spot,St.spotLightShadows.value=O.state.spotShadow,St.rectAreaLights.value=O.state.rectArea,St.ltc_1.value=O.state.rectAreaLTC1,St.ltc_2.value=O.state.rectAreaLTC2,St.pointLights.value=O.state.point,St.pointLightShadows.value=O.state.pointShadow,St.hemisphereLights.value=O.state.hemi,St.sunShadowMatrix.value=O.state.sunShadowMatrix,St.sunShadowCascade.value=O.state.sunShadowCascade,St.directionalShadowMatrix.value=O.state.directionalShadowMatrix,St.spotLightMatrix.value=O.state.spotLightMatrix,St.spotLightMap.value=O.state.spotLightMap,St.pointShadowMatrix.value=O.state.pointShadowMatrix),F.numLightProbeGrids=yl(b.state.lightProbeGridArray),F.currentProgram=Gt,F.uniformsList=null,Gt}function Ch(v,I,z,F,O){let ot=wt.get(v),yt=ot.currentProgram.id+","+F+","+O,lt=ot.programVariants.get(yt);return lt===void 0?(lt=Wi(v,I,z),ot.programVariants.set(yt,lt)):(ot.currentProgram=lt,ot.uniformsList=null,ot.outputColorSpace=F,ot.toneMapping=O),lt}function Ml(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Oi.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Sl(v,I){let z=wt.get(v);z.outputColorSpace=I.outputColorSpace,z.batching=I.batching,z.batchingColor=I.batchingColor,z.instancing=I.instancing,z.instancingColor=I.instancingColor,z.instancingMorph=I.instancingMorph,z.skinning=I.skinning,z.morphTargets=I.morphTargets,z.morphNormals=I.morphNormals,z.morphColors=I.morphColors,z.morphTargetsCount=I.morphTargetsCount,z.numClippingPlanes=I.numClippingPlanes,z.numIntersection=I.numClipIntersection,z.vertexAlphas=I.vertexAlphas,z.vertexTangents=I.vertexTangents,z.toneMapping=I.toneMapping}function Ih(v,I,z,F,O){I.isScene!==!0&&(I=Ie),Dt.resetTextureUnits();let ot=I.fog,yt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,lt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ht.workingColorSpace,mt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Tt=M.get(F.envMap||yt,mt),It=F.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Gt=!!z.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),St=!!z.morphAttributes.position,Bt=!!z.morphAttributes.normal,le=!!z.morphAttributes.color,Kt=vn;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Kt=R.toneMapping);let $t=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Me=$t!==void 0?$t.length:0,Mt=wt.get(F),we=b.state.lights;if(oe===!0&&(ke===!0||v!==Q)){let Qt=v===Q&&F.id===W;Y.setState(F,v,Qt)}let Yt=!1,Zn=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==we.state.version||O.isBatchedMesh&&Mt.batching===!1||!O.isBatchedMesh&&Mt.batching===!0||O.isBatchedMesh&&Mt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Mt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Mt.instancing===!1||!O.isInstancedMesh&&Mt.instancing===!0||O.isSkinnedMesh&&Mt.skinning===!1||!O.isSkinnedMesh&&Mt.skinning===!0||O.isInstancedMesh&&Mt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Mt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Mt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Mt.instancingMorph===!1&&O.morphTexture!==null||Mt.envMap!==Tt||F.fog===!0&&Mt.fog!==ot||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Y.numPlanes||Mt.numIntersection!==Y.numIntersection)||Mt.vertexAlphas!==It||Mt.vertexTangents!==Gt||Mt.morphTargets!==St||Mt.morphNormals!==Bt||Mt.morphColors!==le||Mt.morphTargetsCount!==Me||Mt.numLightProbeGrids!==yl(b.state.lightProbeGridArray)?Yt=!0:(Mt.outputColorSpace!==lt||Mt.toneMapping!==Kt)&&(Zn=!0):(Yt=!0,Mt.__version=F.version);let Se=Mt.currentProgram;(Yt===!0||Zn===!0)&&(Se=Zn===!0?Ch(F,I,O,lt,Kt):Wi(F,I,O),G&&F.isNodeMaterial&&G.onUpdateProgram(F,Se,Mt));let Is=!1,Ln=!1,Jn=!1,qt=Se.getUniforms(),_e=Mt.uniforms;if(rt.useProgram(Se.program)&&(Is=!0,Ln=!0,Jn=!0),F.id!==W&&(W=F.id,Ln=!0),Is||Q!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),qt.setValue(P,"projectionMatrix",v.projectionMatrix),qt.setValue(P,"viewMatrix",v.matrixWorldInverse);let fe=qt.map.cameraPosition;fe!==void 0&&fe.setValue(P,Je.setFromMatrixPosition(v.matrixWorld)),se.logarithmicDepthBuffer&&qt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&qt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Ln=!0,Jn=!0)}if(Mt.needsLights&&(we.state.sunShadowMap.length>0&&qt.setValue(P,"sunShadowMap",we.state.sunShadowMap,Dt),we.state.directionalShadowMap.length>0&&qt.setValue(P,"directionalShadowMap",we.state.directionalShadowMap,Dt),we.state.spotShadowMap.length>0&&qt.setValue(P,"spotShadowMap",we.state.spotShadowMap,Dt),we.state.pointShadowMap.length>0&&qt.setValue(P,"pointShadowMap",we.state.pointShadowMap,Dt)),O.isSkinnedMesh){qt.setOptional(P,O,"bindMatrix"),qt.setOptional(P,O,"bindMatrixInverse");let Qt=O.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),qt.setValue(P,"boneTexture",Qt.boneTexture,Dt))}O.isBatchedMesh&&(qt.setOptional(P,O,"batchingTexture"),qt.setValue(P,"batchingTexture",O._matricesTexture,Dt),qt.setOptional(P,O,"batchingIdTexture"),qt.setValue(P,"batchingIdTexture",O._indirectTexture,Dt),qt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&qt.setValue(P,"batchingColorTexture",O._colorsTexture,Dt));let Ke=z.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&E.update(O,z,Se),(Ln||Mt.receiveShadow!==O.receiveShadow)&&(Mt.receiveShadow=O.receiveShadow,qt.setValue(P,"receiveShadow",O.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(_e.envMapIntensity.value=I.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=og()),Ln){if(qt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&Ph(_e,Jn),ot&&F.fog===!0&&it.refreshFogUniforms(_e,ot),it.refreshMaterialUniforms(_e,F,pt,At,b.state.transmissionRenderTarget[v.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let Qt=A,fe=0;for(let hn of b.state.lightProbeGridArray)hn.texture!==null&&(Qt.textures[fe]=hn.texture,Qt.min[fe]=hn.boundingBox.min,Qt.max[fe]=hn.boundingBox.max,Qt.resolution[fe]=hn.resolution,Qt.intensity[fe]=hn.intensity,fe++);for(let hn in Qt)Qt[hn].length=fe;_e.probesSH.value=Qt.textures,_e.probesMin.value=Qt.min,_e.probesMax.value=Qt.max,_e.probesResolution.value=Qt.resolution,_e.probesIntensity.value=Qt.intensity}Oi.upload(P,Ml(Mt),_e,Dt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Oi.upload(P,Ml(Mt),_e,Dt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&qt.setValue(P,"center",O.center),qt.setValue(P,"modelViewMatrix",O.modelViewMatrix),qt.setValue(P,"normalMatrix",O.normalMatrix),qt.setValue(P,"modelMatrix",O.matrixWorld),F.uniformsGroups!==void 0){let Qt=F.uniformsGroups;for(let fe=0,hn=Qt.length;fe<hn;fe++){let Tl=Qt[fe];ht.update(Tl,Se),ht.bind(Tl,Se)}}return Se}function Ph(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Lh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,I,z){let F=wt.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),wt.get(v.texture).__webglTexture=I,wt.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:z,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let z=wt.get(v);z.__webglFramebuffer=I,z.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,z=0){K=v,$=I,V=z;let F=null,O=!1,ot=!1;if(v){let lt=wt.get(v);if(lt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,lt.__webglFramebuffer),gt.copy(v.viewport),_t.copy(v.scissor),kt=v.scissorTest,rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(kt),W=-1;return}else if(lt.__webglFramebuffer===void 0)Dt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Dt.rebindTextures(v,wt.get(v.texture).__webglTexture,wt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let It=v.depthTexture;if(lt.__boundDepthTexture!==It){if(It!==null&&wt.has(It)&&(v.width!==It.image.width||v.height!==It.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(v)}}let mt=v.texture;(mt.isData3DTexture||mt.isDataArrayTexture||mt.isCompressedArrayTexture)&&(ot=!0);let Tt=wt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?F=Tt[I][z]:F=Tt[I],O=!0):v.samples>0&&Dt.useMultisampledRTT(v)===!1?F=wt.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?F=Tt[z]:F=Tt,gt.copy(v.viewport),_t.copy(v.scissor),kt=v.scissorTest}else gt.copy(Et).multiplyScalar(pt).round(),_t.copy(Jt).multiplyScalar(pt).round(),kt=ee;if(z!==0&&(F=L),rt.bindFramebuffer(P.FRAMEBUFFER,F)&&rt.drawBuffers(v,F),rt.viewport(gt),rt.scissor(_t),rt.setScissorTest(kt),O){let lt=wt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,lt.__webglTexture,z)}else if(ot){let lt=I;for(let mt=0;mt<v.textures.length;mt++){let Tt=wt.get(v.textures[mt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+mt,Tt.__webglTexture,z,lt)}}else if(v!==null&&z!==0){let lt=wt.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,lt.__webglTexture,z)}W=-1};function bl(v){let I=wt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=se.textureFormatReadable(v.format),I.__typeReadable=se.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,z,F,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);try{let It=v.textures[lt],Gt=It.format,St=It.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Bt=bl(It);if(Bt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Bt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-F&&z>=0&&z<=v.height-O&&P.readPixels(I,z,F,O,nt.convert(Gt),nt.convert(St),ot)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,I,z,F,O,ot,yt,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=wt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&yt!==void 0&&(mt=mt[yt]),Array.isArray(mt)&&(mt=mt[0]),mt)if(I>=0&&I<=v.width-F&&z>=0&&z<=v.height-O){let Tt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,mt);let It=v.textures[lt],Gt=It.format,St=It.type;v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+lt);let Bt=bl(It);if(Bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(I,z,F,O,nt.convert(Gt),nt.convert(St),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,Tt);let Kt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lc(P,Kt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(le),P.deleteSync(Kt),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,z=0){let F=Math.pow(2,-z),O=Math.floor(v.image.width*F),ot=Math.floor(v.image.height*F),yt=I!==null?I.x:0,lt=I!==null?I.y:0;Dt.setTexture2D(v,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,yt,lt,O,ot),rt.unbindTexture()},this.copyTextureToTexture=function(v,I,z=null,F=null,O=0,ot=0){let yt,lt,mt,Tt,It,Gt,St,Bt,le,Kt=v.isCompressedTexture?v.mipmaps[ot]:v.image;if(z!==null)yt=z.max.x-z.min.x,lt=z.max.y-z.min.y,mt=z.isBox3?z.max.z-z.min.z:1,Tt=z.min.x,It=z.min.y,Gt=z.isBox3?z.min.z:0;else{let qt=Math.pow(2,-O);yt=Math.floor(v.width*qt),lt=Math.floor(v.height*qt),v.isDataArrayTexture?mt=Kt.depth:v.isData3DTexture?mt=Math.floor(Kt.depth*qt):mt=1,Tt=0,It=0,Gt=0}F!==null?(St=F.x,Bt=F.y,le=F.z):(St=0,Bt=0,le=0);let $t=nt.convert(I.format),Me=nt.convert(I.type),Mt;I.isData3DTexture?(Dt.setTexture3D(I,0),Mt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Dt.setTexture2DArray(I,0),Mt=P.TEXTURE_2D_ARRAY):(Dt.setTexture2D(I,0),Mt=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let we=rt.getParameter(P.UNPACK_ROW_LENGTH),Yt=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),Zn=rt.getParameter(P.UNPACK_SKIP_PIXELS),Se=rt.getParameter(P.UNPACK_SKIP_ROWS),Is=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,Kt.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kt.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),rt.pixelStorei(P.UNPACK_SKIP_ROWS,It),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Gt);let Ln=v.isDataArrayTexture||v.isData3DTexture,Jn=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let qt=wt.get(v),_e=wt.get(I),Ke=wt.get(qt.__renderTarget),Qt=wt.get(_e.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,Ke.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let fe=0;fe<mt;fe++)Ln&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(v).__webglTexture,O,Gt+fe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.get(I).__webglTexture,ot,le+fe)),P.blitFramebuffer(Tt,It,Tt+yt,It+lt,St,Bt,St+yt,Bt+lt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||wt.has(v)){let qt=wt.get(v),_e=wt.get(I);rt.bindFramebuffer(P.READ_FRAMEBUFFER,B),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let Ke=0;Ke<mt;Ke++)Ln?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qt.__webglTexture,O,Gt+Ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qt.__webglTexture,O),Jn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.__webglTexture,ot,le+Ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_e.__webglTexture,ot),O!==0?P.blitFramebuffer(Tt,It,Tt+yt,It+lt,St,Bt,St+yt,Bt+lt,P.COLOR_BUFFER_BIT,P.NEAREST):Jn?P.copyTexSubImage3D(Mt,ot,St,Bt,le+Ke,Tt,It,yt,lt):P.copyTexSubImage2D(Mt,ot,St,Bt,Tt,It,yt,lt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Jn?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(Mt,ot,St,Bt,le,yt,lt,mt,$t,Me,Kt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Mt,ot,St,Bt,le,Kt.width,Kt.height,mt,$t,Kt.data):P.texSubImage3D(Mt,ot,St,Bt,le,yt,lt,mt,$t,Me,Kt):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ot,St,Bt,yt,lt,$t,Me,Kt.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ot,St,Bt,Kt.width,Kt.height,$t,Kt.data):P.texSubImage2D(P.TEXTURE_2D,ot,St,Bt,yt,lt,$t,Me,Kt);rt.pixelStorei(P.UNPACK_ROW_LENGTH,we),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Yt),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Zn),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Se),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,Is),ot===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Mt),rt.unbindTexture()},this.initRenderTarget=function(v){wt.get(v).__webglFramebuffer===void 0&&Dt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Dt.setTextureCube(v,0):v.isData3DTexture?Dt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Dt.setTexture2DArray(v,0):Dt.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){$=0,V=0,K=null,rt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var gh=`:host{color:#fff;background:var(--bg,#040a06);position:absolute;inset:0;font:500 16px Montserrat,Arial,sans-serif}
:host([solo]){position:fixed}
*{box-sizing:border-box}video,canvas,:host:after{position:absolute;width:100%;height:100%;inset:0;object-fit:cover}video{visibility:hidden}
:host:after{content:"";opacity:var(--vg,1);background:linear-gradient(0deg,#020905ed,transparent 39%),linear-gradient(70deg,#010904da,transparent 54%),linear-gradient(#00100868,transparent 25%);pointer-events:none}
button{font:inherit;background:none;color:inherit;cursor:pointer;border:0}
header,article,footer{position:absolute;z-index:1;left:5.5%;right:5.5%}
header{display:none;align-items:center;justify-content:space-between;top:5%;letter-spacing:.16em;font-size:12px}
:host([solo]) header{display:flex}
header span:before{content:"";display:inline-block;background:#18ff00;width:.68em;height:.68em;border-radius:50%;margin-right:12px;box-shadow:0 0 16px #0f8}
header button{background:#051008a8;backdrop-filter:blur(10px);padding:12px 22px;border-radius:25px;border:1px solid #ffffff46}
article>img,article>h2,article>p,article::before{opacity:var(--a,0)}
article{bottom:var(--tx,16%);right:auto;width:39%;pointer-events:none;text-shadow:0 2px 30px #0007}
img{width:clamp(105px,10.3vw,180px);height:clamp(43px,4.6vw,84px);object-fit:contain;object-position:left bottom;display:block;margin-bottom:2.5vh;filter:drop-shadow(0px 1px 12px #001c0f70)}
h2{font-size:min(4.65vw,8.7vh);line-height:.99;margin:0;letter-spacing:-.071em;font-weight:520;text-wrap:balance}
p{font-size:clamp(14px,1.16vw,23px);line-height:1.47;max-width:26em;margin:2.3vh 0 0;font-weight:450;text-wrap:pretty}
footer{display:flex;bottom:var(--pe,4.5%);justify-content:space-between;font-size:clamp(12px,1vw,19px)}
:host([solo]) footer{bottom:4.5%}:host([solo]) article{bottom:16%}
footer:before{content:'';height:2px;background:linear-gradient(90deg,#18ff00 var(--p),#ffffff40 var(--p));position:absolute;inset:0 0 auto}
footer button{padding:15px 0 8px;position:relative;opacity:.55}
footer button:hover,footer button[aria-current=step]{opacity:1}
footer:after{content:'';position:absolute;top:-2.5px;left:var(--p);width:7px;height:7px;margin-left:-6px;border-radius:50%;background:#b9ff9a;box-shadow:0 0 14px 2px #18ff00b0}footer button{transition:opacity .25s}footer button.ja{opacity:.85}
@media(max-aspect-ratio:9/10){article,:host([solo]) article{bottom:var(--tx,15%);width:89%}img{height:36px;width:100px;margin-bottom:12px}h2{font-size:min(9.1vw,5vh)}p{font-size:clamp(13px,3.5vw,18px);margin-top:12px;max-width:36em}
footer{font-size:2.52vw;bottom:var(--pe,5%)}footer button{padding:13px 0}:host([solo]) footer{bottom:5%}:host([solo]) article{bottom:15%}
:host:after{background:linear-gradient(0deg,#040a06 0%,#040a06e6 26%,#040a0600 54%)}
header{font-size:10px;top:3%}}
\r
@media(min-aspect-ratio:10/9){article[data-line=club]{left:65%;width:32%}article[data-line=club] p{max-width:21em}article[data-line=club] h2{font-size:min(4.5vw,8vh)}article[data-line=telecom]::before{content:"";position:absolute;inset:-45% -45% -64% -50%;background:radial-gradient(ellipse at 62% 50%,#031509b5,transparent 69%);z-index:-1;pointer-events:none}article[data-line=telecom]{left:68%;width:29%;text-shadow:0 2px 16px #000c}article[data-line=telecom] p{max-width:20em}article[data-line=telecom] h2{font-size:min(4.25vw,8vh)}article[data-line=mobile]::before{content:"";position:absolute;inset:-45% -45% -64% -50%;background:radial-gradient(ellipse at 62% 50%,#031509eb,transparent 69%);z-index:-1;pointer-events:none}article[data-line=mobile]{left:65%;width:29%;text-shadow:0 2px 16px #000c}article[data-line=mobile] p{max-width:20em}article[data-line=mobile] h2{font-size:min(4.25vw,8vh)}}\r
`;var ws=[["energy","Energia","Sol na sua<br>conta de luz.","A energia limpa de usinas parceiras d\xE1 desconto na fatura da sua casa, sem instalar placas.",null,null,.49],["aqua","Aqua","Menos ar<br>na tubula\xE7\xE3o.","O dispositivo Aqua ajuda a reduzir a passagem de ar pelo hidr\xF4metro da sua casa.",null,null,.49],["club","Club","Hoje tem<br>cinema.","Com o iGreen Club, voc\xEA encontra descontos em parceiros e participa de sorteios pelo app.",null,null,.37],["telecom","Telecom","Seu n\xFAmero<br>vai com voc\xEA.","Escolha uma linha nova ou traga seu n\xFAmero para um plano de celular sem fidelidade.",null,null,.48],["mobile","Mobile","Uma linha<br>nos EUA.","A iGreen Mobile oferece planos de celular em d\xF3lar e atendimento em ingl\xEAs para quem vive nos Estados Unidos.",null,null,.34],["mob","MOB","Uma pausa<br>para recarregar.","Encontre o eletroposto no mapa e pague a recarga do carro el\xE9trico pelo aplicativo.",null,null,.59],["seguros","Seguros","Prote\xE7\xE3o<br>no tr\xE2nsito.","Conhe\xE7a as op\xE7\xF5es de seguro para carro e moto e confira as coberturas antes de contratar.",null,null,.55]],FT={"c":[0.0,4.05,6.8,10.25,14.5,17.85,21.5],"s":[3.05,5.8,9.25,13.5,16.85,20.5,24.75],"fim":26.3333},Rs=[[-0.12,0],[0,3.05],[0.29,3.39],[0.5,4.033],[0.5001,4.05],[0.71,4.625],[1,5.8],[1.29,6.14],[1.5,6.783],[1.5001,6.8],[1.71,7.375],[2,9.25],[2.29,9.59],[2.5,10.233],[2.5001,10.25],[2.71,10.825],[3,13.5],[3.29,13.84],[3.5,14.483],[3.5001,14.5],[3.71,15.075],[4,16.85],[4.29,17.19],[4.5,17.833],[4.5001,17.85],[4.71,18.425],[5,20.5],[5.29,20.84],[5.5,21.483],[5.5001,21.5],[5.71,22.075],[6,24.75],[7,26.3033]];var PX=[[[0,.5],[.9,.52],[1.9,.65],[3.05,.665]],[[4.05,.62],[5.8,.575]],[[6.8,.42],[7.7,.36],[9.25,.35]],[[10.25,.5],[13.5,.485]],[[14.5,.28],[16.85,.31]],[[17.85,.705],[20.5,.705]],[[21.5,.48],[24.75,.525]]],HV=.64;var qn=i=>Math.max(0,Math.min(i,1)),hi=i=>qn(i)**2*(3-2*qn(i)),ui=(i,t,e)=>i+(t-i)*e,Gi=document.querySelector("#pvSol"),Da=Gi.hasAttribute("solo"),Mh=Gi.attachShadow({mode:"open"});Mh.innerHTML="<style>"+gh+'</style><video muted playsinline preload="auto"></video><canvas></canvas><header><span>CONEX\xD5ES</span><button id="play">Assistir\u3000\u25B6</button></header><article><img><h2></h2><p></p></article><footer></footer>';var cn=i=>Mh.querySelector(i),ge=cn("video"),Sh=cn("canvas"),ll=cn("footer"),ol=cn("article");ge.muted=!0;var vt=0,pt=0,vT=null,RV=!1;Gi.fx={pix:0,ex:0,ep:0,ui:1};"requestVideoFrameCallback"in ge&&function z(){ge.requestVideoFrameCallback((_,m)=>{vt=m.mediaTime,RV=!0,vT&&(vT.needsUpdate=!0),di=!0;z()})}();{let vai=()=>(window.CG?CG.pega("img/p33/linhas.webm"):fetch("img/p33/linhas.webm",{priority:"low"}).then(r=>r.blob())).then(b=>{ge.src=URL.createObjectURL(b)});window.CG||document.readyState==="complete"?vai():addEventListener("load",vai)}var Ee=0,_h=0,ki=!1,Th=0,xh=0,Vi=null,vh=-1,hl=0,ul=0,Ia=0,Pa=0,fl=!1,di=!0,La=-1,hg=!1,Na=matchMedia("(prefers-reduced-motion: reduce)"),Ah=()=>{},dl=()=>{};function ug(){let i=new wa({canvas:Sh,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),t=new ns,e=new Li(-1,1,1,-1,0,2),n=new ls(ge),s={film:{value:n},crop:{value:new zt},center:{value:new zt},phase:{value:0},stepMix:{value:0},px:{value:1},portrait:{value:0},pix:{value:0},live:{value:0},asp:{value:1.6},ex:{value:0},ep:{value:0},flight:{value:0},fa:{value:null},fb:{value:null},ca:{value:new zt},cb:{value:new zt}},CT=FT.c.slice(1),st=Array.from({length:12},(_,k)=>{let x=new Re;x.minFilter=x.magFilter=1006;x.generateMipmaps=!1;let im=new Image;im.onload=()=>{x.image=im;x.needsUpdate=!0;x.ok=!0;i.initTexture(x);di=!0};im.src="img/p10/t"+(k>>1)+(k%2?"b":"a")+".webp";return x}),r=new Ye(new si(2,2),new Oe({uniforms:s,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 q;uniform sampler2D film,fa,fb;uniform float phase,portrait,pix,live,asp,ex,ep;uniform vec2 crop,center,ca,cb;
const vec3 GO=vec3(.482,.847,.2),WH=vec3(.95,.96,.94),DK=vec3(.013,.03,.02);
float hh(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float lum(vec3 c){return dot(c,vec3(.28,.56,.16));}
float box(vec2 l){return max(abs(l.x-.5),abs(l.y-.5));}
vec3 gr(vec3 col,vec2 p,vec2 s){
 float m=smoothstep(.03,.44,p.y)*(1.-.34*smoothstep(.74,1.,p.y));
 float v=1.-.18*dot(s-.5,s-.5);
 float light=dot(col,vec3(.27,.59,.14));
 col=mix(vec3(light),col,1.045);
 col=col*vec3(.98,1.015,.955)+vec3(0.,.012,.006)*(1.-light);
 return mix(vec3(.016,.038,.024),col*v,mix(1.,m,portrait));}
vec3 F(vec2 s){vec2 p=(s-.5)*crop+center;return gr(texture2D(film,p).rgb,p,s);}
// A = video que sai, B = video que entra. O lado que o filme ainda nao mostra vem do quadro parado do corte.
vec3 A(vec2 s){vec2 p=(s-.5)*crop+ca;return gr(live<.5?texture2D(film,p).rgb:texture2D(fa,p).rgb,p,s);}
vec3 B(vec2 s){vec2 p=(s-.5)*crop+cb;return gr(abs(live-1.)<.5?texture2D(film,p).rgb:texture2D(fb,p).rgb,p,s);}
vec3 Fm(vec2 c,vec2 w){return .25*(F(c+w*vec2(.22,.22))+F(c+w*vec2(-.22,.22))+F(c+w*vec2(.22,-.22))+F(c+w*vec2(-.22,-.22)));}
vec3 Am(vec2 c,vec2 w){return .25*(A(c+w*vec2(.22,.22))+A(c+w*vec2(-.22,.22))+A(c+w*vec2(.22,-.22))+A(c+w*vec2(-.22,-.22)));}
vec3 Bm(vec2 c,vec2 w){return .25*(B(c+w*vec2(.22,.22))+B(c+w*vec2(-.22,.22))+B(c+w*vec2(.22,-.22))+B(c+w*vec2(-.22,-.22)));}

// 2 pisca: a grade fica parada; cada quadradinho acende branco, vira verde, apaga e volta ja no outro video
vec3 pisca(){
 float n=mix(60.,24.,portrait);vec2 g=vec2(n,n/asp),id=floor(q*g),l=fract(q*g),c=(id+.5)/g;
 float h=hh(id),h2=hh(id+17.),th=.60*h+.40*(1.-c.y),k=(phase*1.04-.02-th*.68)/.32;
 if(k<=0.)return A(q);if(k>=1.)return B(q);
 float s=step(box(l),.44);vec3 cel;
 if(k<.15)cel=WH;
 else if(k<.46)cel=GO*(.42+.95*lum(Am(c,1./g)));
 else if(k<.62)cel=h2>.55?DK:GO*.42;
 else if(k<.80)cel=mix(GO,WH,h2>.8?1.:0.)*(.35+.95*lum(Bm(c,1./g)));
 else return mix(DK,Bm(c,1./g),max(s,step(.9,k)));
 return mix(DK,cel,s);}

// 3 onda: uma frente de quadrados grandes atravessa a tela; na frente ainda e o video velho, atras ja e o novo
vec3 onda(){
 float n=mix(38.,15.,portrait);vec2 g=vec2(n,n/asp),id=floor(q*g),l=fract(q*g),c=(id+.5)/g;
 float h=hh(id),h2=hh(id+17.),bw=.46;
 float x=c.x+.07*sin(c.y*5.2+phase*5.)+.16*(h-.5);
 float d=(mix(-.17,1.+bw+.17,phase)-x)/bw;
 if(d<=0.)return A(q);if(d>=1.)return B(q);
 vec3 base=d<.5?A(q):B(q),ac=d<.5?Am(c,1./g):Bm(c,1./g);
 float s=smoothstep(0.,.40,d)*(1.-smoothstep(.60,1.,d)),L=lum(ac),pk=exp(-pow((d-.5)/.19,2.));
 vec3 lit=h2>.86?WH:GO*(.22+1.15*L);
 return mix(base,mix(ac*1.12,lit,clamp(pk*1.15,0.,.94)),step(box(l),.51*s));}

// 4 vazado: a imagem se abre em quadrados cada vez maiores, com furo; quanto mais luz, mais cheio. Depois refina de volta
vec3 vazado(){
 float n0=mix(20.,8.,portrait);vec2 g0=vec2(n0,n0/asp),i0=floor(q*g0);
 float hb=hh(i0+3.),tri=1.-abs(2.*phase-1.),lv=clamp(tri*1.3-.03+(hb-.5)*.30,0.,1.),n=n0*exp2(3.-floor(lv*3.999));
 vec2 g=vec2(n,n/asp),id=floor(q*g),l=fract(q*g),c=(id+.5)/g;
 float sw=step(.5,phase+(hb-.5)*.18),sh=(hh(id+5.)-.5)*.10,am=smoothstep(0.,.15,phase+(hb-.5)*.09)*(1.-smoothstep(.85,1.,phase+(hb-.5)*.09));
 vec3 im=sw>.5?B(q):A(q);if(hh(id+41.)>=am)return im;
 vec3 ac=sw>.5?Bm(c,1./g):Am(c,1./g);float L=lum(ac)+sh,r=box(l),ho=.40*(1.-smoothstep(.10,.62,L));
 vec3 co=mix(ac*1.45+.04,GO*(.30+1.05*L),.30+.45*tri);if(hh(id+11.)>.985)co=WH;
 return mix(DK,co,step(r,.45)*step(ho,r+.001));}

// saida em pixel: um mosaico corre na frente, o quadrado acende branco, fica verde, encolhe e mostra a proxima secao
vec4 saiPixel(){
 float n=mix(24.,10.,portrait);vec2 g=vec2(n,n/asp),id=floor(q*g);
 if(hh(id)>.30){g*=2.;id=floor(q*g);if(hh(id+9.)>.62){g*=2.;id=floor(q*g);}}
 vec2 l=fract(q*g),c=(id+.5)/g;float h=hh(id+31.),th=.52*h+.48*c.y,k=(ep*1.16-.16-th*.70)/.30;
 if(k<-.42)return vec4(F(q),1.);
 vec3 ac=Fm(c,1./g);float r=box(l);
 if(k<0.)return vec4(ac,1.);
 if(k<.13)return vec4(mix(DK,WH,step(r,.47)),1.);
 vec3 co=GO*(.38+.95*lum(ac));
 if(k<.46)return vec4(mix(DK,co,step(r,.47)),1.);
 float s=ceil((1.-(k-.46)/.54)*5.)/5.;
 return k<1.?vec4(co,1.)*step(r,.47*s):vec4(0.);}

// saida em fatias: tiras verticais sobem em escada, com a imagem andando mais devagar que a tira
vec4 saiFatias(){
 float n=mix(11.,5.,portrait),i=floor(q.x*n),lx=fract(q.x*n),dl=.46*i/(n-1.),t=clamp((ep-dl)/.54,0.,1.),o=t*t*(3.-2.*t);
 float y=q.y-o,gp=.022*smoothstep(0.,.10,o);
 if(y<0.||lx<gp||lx>1.-gp)return vec4(0.);
 vec3 co=F(vec2(q.x,q.y-o*.42));float on=smoothstep(0.,.04,o);
 co*=1.-.45*on*exp(-y*5.);co+=GO*on*(.75*exp(-y*22.));
 co=mix(co,vec3(.80,1.,.45),on*step(y,.0042));
 return vec4(co,1.);}

// saida "dissolver": o mosaico corre na diagonal, clareia, acende verde e apaga no preto da proxima secao
float noise2(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.545);}
vec3 dissolver(vec3 base,vec2 uv){
 vec2 grid=vec2(asp,1.)*62.,cell=floor(uv*grid);float n=noise2(cell);
 float burn=1.54*ep-.08-(.51*uv.x+.28*(1.-uv.y)+.42*n);
 vec3 px=texture2D(film,((cell+.5)/grid-.5)*crop+center).rgb;
 vec3 c=mix(base,px,smoothstep(-.22,-.1,burn));
 c=mix(c,n>.6?vec3(.49,.96,.25):vec3(.89,.95,.87),smoothstep(-.08,-.02,burn));
 return mix(c,vec3(.0196),smoothstep(-.005,.09,burn));}

void main(){
 if(ex>2.5){gl_FragColor=vec4(dissolver(F(q),q),1.);return;}
 if(ex>.5){gl_FragColor=ex<1.5?saiPixel():saiFatias();return;}
 if(pix>1.5&&pix<4.5&&phase>.001&&phase<.999){gl_FragColor=vec4(pix<2.5?pisca():pix<3.5?onda():vazado(),1.);return;}
 float fade=pix>1.5&&pix<4.5?0.:smoothstep(.06,.405,phase+(.5-q.y)*.105)*(1.-smoothstep(.59,.94,phase+(.5-q.y)*.105));
 vec3 dark=vec3(.013,.029,.024)+.022*(1.-length(q-.5));
 // se o filme ainda esta em outro video (rolagem rapida), entra o quadro parado do video certo, sem piscar
 vec3 im=phase<.5?(live<.5?F(q):A(q)):(abs(live-1.)<.5?F(q):B(q));
 gl_FragColor=vec4(mix(im,dark,fade),1.);}`}));r.renderOrder=0,t.add(r);let a,o=12e3;function l(_){let y=new Float32Array(o*3),p=new Uint8Array(o*3);for(let f=0;f<o;f++){let T=(_*o+f)*7;y[3*f]=(a[T]+256*a[T+1])/65535,y[3*f+1]=1-(a[T+2]+256*a[T+3])/65535,y[3*f+2]=Math.sin(f*712.78)*43758.5453%1,p.set(a.subarray(T+4,T+7),f*3)}return[new Ue(y,3),new Ue(p,3,!0)]}let c=[],h=new rn,m=-1;function u(_){c.length&&_!==m&&(m=_,h.setAttribute("position",c[_][0]),h.setAttribute("nextPos",c[_+1][0]),h.setAttribute("tint",c[_][1]),h.setAttribute("nextTint",c[_+1][1]))}(window.CG?CG.pega("img/p33/particulas.bin"):fetch("img/p33/particulas.bin")).then(r=>r.arrayBuffer()).then(b=>{a=new Uint8Array(b);c=Array.from({length:36},(_,y)=>l(y));a=null;u(0);di=!0;Hi()});let g=new os(h,new Oe({transparent:!0,uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`uniform float phase,stepMix,px,pix,flight;uniform vec2 crop,center;
 attribute vec3 nextPos,tint,nextTint;varying vec4 particle;varying float furo;
float es(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
 void main(){
 furo=-1.;
 if(pix>4.5){
  float r=position.z,bridge=smoothstep(.305,.495,phase)*(1.-smoothstep(.50,.695,phase)),k=clamp(stepMix+r*.14*bridge,0.,1.);
  vec3 c=mix(tint,nextTint,k);float lum=dot(c,vec3(.28,.56,.16)),seed=fract(abs(r)*121.77),level=clamp(.14+lum*1.38,.25,1.);
  vec2 pt=mix(position.xy,nextPos.xy,smoothstep(.32,.68,phase));
  float n=fract(sin(floor(pt.x*146.)*83.15)*1517.8);
  pt.y-=smoothstep(.15+.21*n,.54,phase)*(1.-smoothstep(.54,.71+.26*n,phase))*(.12+.35*n)*(.22+.78*seed);
  float opacity=smoothstep(.01,.30,phase+.09*(1.-pt.y))*(1.-smoothstep(.61+n*.11,.96,phase));
  vec2 g=vec2(155.,87.1875);pt=(floor(pt*g)+.5)/g;
  gl_Position=vec4(2.*(pt-center)/crop,0.,1.);gl_PointSize=max(1.,px*(.38+.59*seed)*(.37+.63*opacity));
  vec3 color=mix(mix(vec3(.965,.986,.941),vec3(.44,.98,.20),n)*level,c*1.28+.045,.34);
  particle=vec4(color,opacity*mix(.53,1.,level));return;}
 if(pix>.5){
  float ra=abs(position.z),rb=fract(ra*57.31),rc=fract(ra*191.7),br=smoothstep(.30,.48,phase)*(1.-smoothstep(.52,.70,phase));
  float kk=clamp(stepMix*1.34-ra*.34,0.,1.);
  vec2 a=position.xy,b=nextPos.xy,pp=mix(a,b,stepMix);
  if(flight>.5)pp=rb<.5?vec2(mix(a.x,b.x,es(kk*1.8)),mix(a.y,b.y,es(kk*1.8-.8))):vec2(mix(a.x,b.x,es(kk*1.8-.8)),mix(a.y,b.y,es(kk*1.8)));
  pp+=(vec2(rb,rc)-.5)*vec2(.20,.26)*br*br;
  float z=rc>.965?3.:rc>.80?2.:1.;vec2 lat=vec2(118.,66.375)/z;
  pp=(floor(pp*lat)+.5)/lat;
  vec3 c=mix(tint,nextTint,flight>.5?step(.5,kk):stepMix);float lu=dot(c,vec3(.28,.56,.16));
  float w=(.5-pp.y)*.20+(rb-.5)*.10,am=smoothstep(.02,.26,phase+w)*(1.-smoothstep(.74,.98,phase+w));
  float fl=fract(rb*9.7+phase*4.);
  vec3 co=c*1.5+vec3(.03,.085,.03);co=mix(co,vec3(.482,.847,.2)*(.45+1.1*lu),.18+.62*br);
  if(fl>.955&&br>.05)co=vec3(.95,.96,.94);else if(fl>.80&&br>.05)co=vec3(.482,.847,.2);
  gl_Position=vec4((pp-center)/crop*2.,0.,1.);
  gl_PointSize=max(2.,floor(px*155./118.*z*.90*ceil(am*4.)/4.));
  furo=z>1.5&&br>.04?.5-.17*min(1.,br*1.6):-1.;particle=vec4(co,am>.02?1.:0.);return;}
 float r=position.z;
 float depth=sin(phase*3.14159);
 float bridge=smoothstep(.305,.495,phase)*(1.-smoothstep(.50,.695,phase));
 float k=clamp(stepMix+r*.14*bridge,0.,1.);
 vec2 p=mix(position.xy,nextPos.xy,k);
 float arc=sin(6.28318*(phase-.25));
 p.x+=.024*depth*arc+bridge*(r*.038+.016*sin(p.y*8.+phase*12.));
 p.y+=bridge*(.031*sin(r*15.)+.027*sin(p.x*7.+phase*6.));
 p=(p-.5)*(1.+depth*.052+bridge*.06*r)+.5;
 vec2 lattice=vec2(155.,87.1875); vec2 cell=(floor(p*lattice)+.5)/lattice; p=mix(cell,p,.012+.988*smoothstep(.48,1.,bridge)); vec2 xy=(p-center)/crop;
 vec3 c=mix(tint,nextTint,k);
 float lum=dot(c,vec3(.28,.56,.16));
 float wave=(.5-p.y)*.20+r*.036;
 float amount=smoothstep(.028,.32,phase+wave)*(1.-smoothstep(.68,.97,phase+wave));
 vec3 viridian=vec3(.21,.98,.54);
 vec3 col=mix(c*1.55+vec3(.055,.145,.078),viridian,.08+.18*bridge);
 col+=vec3(.16,.38,.23)*smoothstep(.78,1.,r)*depth;
 gl_Position=vec4(xy*2.,0.,1.);
 gl_PointSize=max(1.,px*(.52+lum*.89+.06*r)*(.42+.67*amount));
 particle=vec4(col,amount*(.54+.41*lum));
 }`,fragmentShader:`varying vec4 particle;varying float furo;uniform float pix;void main(){
 if(pix>4.5){gl_FragColor=particle;return;}
 if(pix>.5){vec2 u=abs(gl_PointCoord-.5);if(particle.a<.5||(furo>0.&&max(u.x,u.y)<furo))discard;gl_FragColor=vec4(particle.rgb,1.);return;}
 float d=distance(gl_PointCoord,vec2(.5));if(d>.5)discard;
 gl_FragColor=vec4(particle.rgb,particle.a*(1.-smoothstep(.31,.50,d)));}`}));g.frustumCulled=!1,g.renderOrder=1,t.add(g),dl=()=>{let _=innerWidth,y=innerHeight;hg=_/y<.88,i.setPixelRatio(Math.min(devicePixelRatio,typeof LV==="undefined"?1.6:LV.d(1.6),1.6,2048/_)),i.setSize(_,y,!1),di=!0},dl();vT=n;let xc=(j,w)=>{let P=PX[j],t=Math.max(P[0][0],Math.min(vt,P[P.length-1][0])),k=1;for(;k<P.length-1&&t>P[k][0];)k++;let[a,x]=P[k-1],[c,z]=P[k];return ui(ws[j][6],ui(x,z,hi((t-a)/(c-a))),w)},yc=(b,A,q)=>.5-Math.max(0,.5*b/A-.5)-.006*q+.31*(1-b/A)*hi((A-1.4)/.6)-Pa*.006*(1-q),sx=(_,f,C,b,A,w)=>{let X=Gi.fx;s.pix.value=X.pix;s.ex.value=X.ex;s.ep.value=X.ep;s.asp.value=innerWidth/innerHeight;let k=0;for(;k<6&&vt>=CT[k]-.006;)k++;s.live.value=k===f?0:k===f+1?1:2;s.fa.value=st[2*f];s.fb.value=st[2*f+1];if(!st[2*f].ok||!st[2*f+1].ok){if(X.pix>1.5&&X.pix<4.5)s.pix.value=0;s.live.value=C<.5?0:1}if(Na.matches)s.live.value=0;for(let[u,j]of[[s.ca,f],[s.cb,f+1]])u.value.set(Math.max(b*.5,Math.min(1-b*.5,xc(j,w)))+Ia*.007,yc(b,A,s.portrait.value))};Ah=(_,y,p)=>{p&&!RV&&(n.needsUpdate=!0);let f=Math.min(5,Math.floor(_)),T=_-f,C=Na.matches?0:qn((T-.29)/.42),A=innerWidth/innerHeight/1.77778,w=1-hi((A-.34)/.23),b=ui(Math.min(1,A),Math.min(1,A/HV),w),d=1.012+.036*Math.sin(C*Math.PI);b/=d;let q=hi((b/A-1)/.15),S=ui(xc(f,w),xc(f+1,w),hi((T-.27)/.46));if(s.center.value.set(Math.max(b*.5,Math.min(1-b*.5,S))+Ia*.007,yc(b,A,q)),s.crop.value.set(b,b/A),s.portrait.value=q,s.phase.value=C,sx(_,f,C,b,A,w),s.px.value=i.domElement.width/155/b,g.visible=c.length>0&&C>.001&&C<.999&&(s.pix.value<1.5||s.pix.value>4.5)&&s.ex.value<.5,g.visible){let D=[0,.19,.32,.68,.81,1],R=0;for(;R<4&&C>D[R+1];)R++;u(f*6+R);let N=(C-D[R])/(D[R+1]-D[R]);s.stepMix.value=R===2&&(s.pix.value<.5||s.pix.value>4.5)?hi(N):N;s.flight.value=R===2?1:0}i.render(t,e)}}try{ug()}catch(i){console.warn(i),Sh.hidden=!0,ge.style.visibility="visible"}var dg=JSON.parse("{\"energy\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE1MC40NCAyNDYuODYgMjY1LjY3IDkwLjkyIiBmaWxsPSIjZmZmZmZmIj48cGF0aCBkPSJNMzM5LjUyIDMyNC41N0wzMzAuMDggMzI0LjU3QzMzMC4zMCAzMjYuMTEgMzMxLjY0IDMyNy4xMiAzMzMuNjIgMzI3LjEyQzMzNC45MyAzMjcuMTIgMzM2LjI1IDMyNi42OCAzMzcuMDMgMzI1Ljk2TDMzOC44NyAzMjcuODRDMzM3LjU5IDMyOS4xNSAzMzUuNjMgMzI5LjkyIDMzMy41MCAzMjkuOTJDMzI5LjM1IDMyOS45MiAzMjYuNzMgMzI3LjQyIDMyNi43MyAzMjMuNTFDMzI2LjczIDMxOS42MCAzMjkuMzMgMzE3LjEyIDMzMy4xOCAzMTcuMTJDMzM3LjYxIDMxNy4xMiAzNDAuMDYgMzIwLjA0IDMzOS41MSAzMjQuNTdMMzM5LjUyIDMyNC41N00zMzAuMTMgMzIyLjM5TDMzNi40MiAzMjIuMzlDMzM2LjI5IDMyMC44MSAzMzUuMTEgMzE5LjgyIDMzMy4yOCAzMTkuODJDMzMxLjU0IDMxOS44MiAzMzAuMzggMzIwLjc2IDMzMC4xMyAzMjIuMzkiLz48cGF0aCBkPSJNMzU0LjEzIDMyMi43NkwzNTQuMTMgMzI5LjYwTDM1MC44NCAzMjkuNjBMMzUwLjg0IDMyMi45NkMzNTAuODQgMzIxLjA4IDM0OS44MiAzMTkuOTkgMzQ4LjE5IDMxOS45OUMzNDYuNDEgMzE5Ljk5IDM0NS4yMSAzMjEuMzAgMzQ1LjIxIDMyMy4xOUwzNDUuMjEgMzI5LjYwTDM0MS45MiAzMjkuNjBMMzQxLjkyIDMxNy4zN0wzNDQuNzcgMzE3LjM3TDM0NC45OSAzMTguNzhDMzQ1Ljk1IDMxNy43MiAzNDcuMzkgMzE3LjEyIDM0OS4wMCAzMTcuMTJDMzUyLjEyIDMxNy4xMiAzNTQuMTMgMzE5LjMwIDM1NC4xMyAzMjIuNzYiLz48cGF0aCBkPSJNMzY5LjE4IDMyNC41N0wzNTkuNzMgMzI0LjU3QzM1OS45NiAzMjYuMTEgMzYxLjMwIDMyNy4xMiAzNjMuMjcgMzI3LjEyQzM2NC41OSAzMjcuMTIgMzY1LjkxIDMyNi42OCAzNjYuNjkgMzI1Ljk2TDM2OC41MiAzMjcuODRDMzY3LjI0IDMyOS4xNSAzNjUuMjkgMzI5LjkyIDM2My4xNSAzMjkuOTJDMzU5LjAxIDMyOS45MiAzNTYuMzkgMzI3LjQyIDM1Ni4zOSAzMjMuNTFDMzU2LjM5IDMxOS42MCAzNTguOTkgMzE3LjEyIDM2Mi44MyAzMTcuMTJDMzY3LjI2IDMxNy4xMiAzNjkuNzIgMzIwLjA0IDM2OS4xNyAzMjQuNTdMMzY5LjE4IDMyNC41N00zNTkuNzggMzIyLjM5TDM2Ni4wNyAzMjIuMzlDMzY1Ljk1IDMyMC44MSAzNjQuNzcgMzE5LjgyIDM2Mi45MyAzMTkuODJDMzYxLjIwIDMxOS44MiAzNjAuMDIgMzIwLjc2IDM1OS43OCAzMjIuMzkiLz48cGF0aCBkPSJNMzgxLjI2IDMxOC4yNEwzNzkuODIgMzIwLjc4QzM3OS4xNCAzMjAuMzEgMzc4LjU0IDMyMC4xNCAzNzcuODQgMzIwLjE0QzM3Ni4wMyAzMjAuMTQgMzc0Ljg3IDMyMS40MCAzNzQuODcgMzIzLjYzTDM3NC44NyAzMjkuNjBMMzcxLjU4IDMyOS42MEwzNzEuNTggMzE3LjM3TDM3NC40MyAzMTcuMzdMMzc0LjY5IDMxOC45MEMzNzUuNjQgMzE3LjY0IDM3Ni44MCAzMTcuMTIgMzc4LjE0IDMxNy4xMkMzNzkuMjggMzE3LjEyIDM4MC40NyAzMTcuNDkgMzgxLjI2IDMxOC4yNCIvPjxwYXRoIGQ9Ik0zOTIuMjEgMzI3Ljc5QzM5My45OSAzMjguNTMgMzk1LjAxIDMyOS44OSAzOTUuMDEgMzMxLjY4QzM5NS4wMSAzMzQuNzcgMzkyLjQxIDMzNi43NyAzODguNDAgMzM2Ljc3QzM4NC4zOSAzMzYuNzcgMzgxLjY2IDMzNC41MCAzODEuODggMzMxLjE2TDM4NS4wNyAzMzEuMTZDMzg1LjAzIDMzMi44NiAzODYuMjkgMzMzLjkzIDM4OC40MCAzMzMuOTNDMzkwLjM2IDMzMy45MyAzOTEuNjcgMzMyLjk5IDM5MS42NyAzMzEuNjBDMzkxLjY3IDMzMC4yMiAzOTAuNDggMzI5LjM3IDM4OC40NCAzMjkuMzdDMzg0LjM1IDMyOS4zNyAzODEuNzYgMzI2Ljk3IDM4MS43NiAzMjMuMjRDMzgxLjc2IDMxOS41MCAzODQuNTEgMzE3LjA3IDM4OC4zOCAzMTcuMDdDMzg5LjUyIDMxNy4wNyAzOTAuNTggMzE3LjMyIDM5MS40NSAzMTcuNzlMMzkyLjk1IDMxNS45M0wzOTUuMzQgMzE3LjcyTDM5My42NyAzMTkuNjdDMzk0LjYyIDMyMC43NiAzOTUuMDEgMzIxLjg1IDM5NS4wMSAzMjMuMjRDMzk1LjAxIDMyNS4yNCAzOTQuMDIgMzI2Ljg1IDM5Mi4yMSAzMjcuNzlMMzkyLjIxIDMyNy43OU0zOTEuNzcgMzIzLjI0QzM5MS43NyAzMjEuMjYgMzkwLjQzIDMxOS45NCAzODguNDAgMzE5Ljk0QzM4Ni4zNiAzMTkuOTQgMzg1LjAzIDMyMS4yNiAzODUuMDMgMzIzLjI0QzM4NS4wMyAzMjUuMjIgMzg2LjM5IDMyNi41MCAzODguNDAgMzI2LjUwQzM5MC40MCAzMjYuNTAgMzkxLjc3IDMyNS4xNyAzOTEuNzcgMzIzLjI0Ii8+PHBhdGggZD0iTTQwOS43NSAzMTcuMzdMNDAyLjA5IDMzNS4wN0wzOTguNTYgMzM1LjA3TDQwMC45OSAzMjkuNDVMMzk2LjE4IDMxNy4zN0wzOTkuNzIgMzE3LjM3TDQwMS41MyAzMjIuMTVMNDAyLjgyIDMyNS44OEw0MDQuMjMgMzIyLjE1TDQwNi4xOCAzMTcuMzdMNDA5Ljc1IDMxNy4zNyIvPjxwYXRoIGQ9Ik00MTAuMTAgMzI3Ljk2QzQxMC4xMCAzMjYuODcgNDEwLjkxIDMyNi4wOCA0MTIuMDMgMzI2LjA4QzQxMy4xNSAzMjYuMDggNDEzLjk5IDMyNi44NyA0MTMuOTkgMzI3Ljk2QzQxMy45OSAzMjkuMDUgNDEzLjE3IDMyOS44MiA0MTIuMDMgMzI5LjgyQzQxMC44OSAzMjkuODIgNDEwLjEwIDMyOS4wNSA0MTAuMTAgMzI3Ljk2Ii8+PHBhdGggZD0iTTQxNS4xMSAzMDYuOTdMNDAzLjM1IDMwNi45N0M0MDMuMzQgMjk3LjU5IDQwMy4zNSAyODguMDQgNDAzLjMyIDI3OC42NkM0MDMuMzAgMjcyLjk3IDM5OC44MiAyNjguNDYgMzkzLjIzIDI2OC40MUMzODcuNjYgMjY4LjM2IDM4My4wOSAyNzIuODggMzgzLjA4IDI3OC41NUMzODIuOTkgMjg4LjAzIDM4My4xOSAyOTcuNDggMzgyLjk5IDMwNi45N0wzNzEuNjEgMzA2Ljk3QzM3MS4yOSAyOTcuNTcgMzcxLjU0IDI5MC4wOCAzNzEuNTAgMjgwLjY3QzM3MS40OCAyNjUuMDkgMzgwLjYyIDI1Ni43OSAzOTMuMjggMjU2LjgwQzQwNS44MiAyNTYuODAgNDE1LjExIDI2NC45OCA0MTUuMTEgMjgwLjQ1QzQxNS4xMSAyODAuNDUgNDE1LjAzIDMwMi44NyA0MTUuMTEgMzA2Ljk3Ii8+PHBhdGggZD0iTTI3MC41NyAyODcuMDhDMjcyLjk3IDI5OC42NyAyODkuNDkgMjk5LjIwIDI5NS40OSAyODkuOThDMjk2LjQ5IDI4OC4zNyAyOTYuNTUgMjg4LjM3IDI5OC4yOSAyODguMTdDMzAxLjgxIDI4Ny43NCAzMDguNDcgMjg2LjgxIDMwOC40NyAyODYuODFDMzA2LjMwIDI5Ny42MiAyOTcuNDMgMzA1Ljc3IDI4Ni4zNiAzMDYuOTJDMjYyLjQ4IDMwOS40MCAyNDkuNDMgMjg0LjY1IDI2Mi44MSAyNjUuMjBDMjc1LjMxIDI0Ny44NiAzMDIuMTQgMjUzLjQ0IDMwOC4wMyAyNzQuMDZDMzA4LjY2IDI3Ni4yNiAzMDguOTQgMjc4LjY2IDMwOS4xMCAyODEuMDJDMjk2LjAyIDI4My4wOCAyODMuNTkgMjg1LjAzIDI3MC41NyAyODcuMDhMMjcwLjU3IDI4Ny4wOE0yOTUuNDUgMjczLjk0QzI5MC44MyAyNjEuMzIgMjcwLjA2IDI2My45OSAyNjkuNjEgMjc3Ljk5QzI3OC4zOSAyNzYuNjIgMjg2Ljg2IDI3NS4yOSAyOTUuNDUgMjczLjk0Ii8+PHBhdGggZD0iTTMyNy40NCAyODcuMDhDMzI5Ljg0IDI5OC42NyAzNDYuMzYgMjk5LjIwIDM1Mi4zNSAyODkuOThDMzUzLjM3IDI4OC4zNyAzNTMuNDMgMjg4LjM3IDM1NS4xNiAyODguMTdDMzU4LjY4IDI4Ny43NCAzNjUuMzQgMjg2LjgxIDM2NS4zNCAyODYuODFDMzYzLjE2IDI5Ny42MiAzNTQuMzAgMzA1Ljc3IDM0My4yMiAzMDYuOTJDMzE5LjM2IDMwOS40MCAzMDYuMzEgMjg0LjY1IDMxOS42OSAyNjUuMjBDMzMyLjE4IDI0Ny44NiAzNTkuMDEgMjUzLjQ0IDM2NC45MCAyNzQuMDZDMzY1LjUzIDI3Ni4yNiAzNjUuODEgMjc4LjY2IDM2NS45NyAyODEuMDJDMzUyLjg4IDI4My4wOCAzNDAuNDYgMjg1LjAzIDMyNy40NSAyODcuMDhMMzI3LjQ0IDI4Ny4wOE0zNTIuMzIgMjczLjk0QzM0Ny43MCAyNjEuMzIgMzI2LjkzIDI2My45OSAzMjYuNDggMjc3Ljk5QzMzNS4yNSAyNzYuNjIgMzQzLjczIDI3NS4yOSAzNTIuMzIgMjczLjk0Ii8+PHBhdGggZD0iTTI1NS4xNSAyNTcuMzhMMjU1LjE1IDI2OC4xNEMyNTUuMTUgMjY4LjE0IDI1My45MiAyNjguMjggMjUzLjMwIDI2OC4zOUMyNTEuMjcgMjY4Ljc4IDI0OS4yOSAyNjkuMjkgMjQ3LjUzIDI3MC40NEMyNDUuMjEgMjcxLjk1IDI0NC4wNiAyNzQuMTcgMjQzLjc0IDI3Ni44MkMyNDMuNTMgMjc4LjYwIDI0My41MSAyODAuNDIgMjQzLjQ5IDI4Mi4yMUMyNDMuNDAgMjg5LjkzIDI0My4yOSAzMDYuODUgMjQzLjI5IDMwNi44NUwyMzIuMDAgMzA2Ljg1QzIzMi4wMCAzMDYuODUgMjMxLjk5IDI4OS4yOCAyMzIuMDcgMjgxLjA2QzIzMi4xNCAyNzQuNDYgMjMzLjIzIDI2OC41OCAyMzcuODcgMjYzLjc3QzI0MS42MCAyNTkuOTAgMjQ3LjMwIDI1OC4wNyAyNTIuNTcgMjU3LjU2QzI1My4zOCAyNTcuNDggMjU0LjIwIDI1Ny40NSAyNTUuMTUgMjU3LjM4TDI1NS4xNSAyNTcuMzgiLz48cGF0aCBkPSJNMTUzLjA1IDMwNi44NkwxNjMuOTMgMzA2Ljg2TDE2My45MyAyNzQuMzBMMTUzLjA1IDI3NC4zMEwxNTMuMDUgMzA2Ljg2Ii8+PHBhdGggZD0iTTE2NS41NCAyNjIuMjBDMTY1LjU0IDI2Ni4wOSAxNjIuMzkgMjY5LjI0IDE1OC40OSAyNjkuMjRDMTU0LjYwIDI2OS4yNCAxNTEuNDQgMjY2LjA5IDE1MS40NCAyNjIuMjBDMTUxLjQ0IDI1OC4zMSAxNTQuNjAgMjU1LjE1IDE1OC40OSAyNTUuMTVDMTYyLjM5IDI1NS4xNSAxNjUuNTQgMjU4LjMxIDE2NS41NCAyNjIuMjAiLz48cGF0aCBkPSJNMjIyLjQxIDI2NS43NUMyMTkuOTAgMjY4LjA2IDIxNi43MCAyNzAuOTMgMjE0LjIxIDI3My4yM0MyMTEuNDUgMjcwLjUxIDIwOC4xNiAyNjguNDggMjA0LjMwIDI2Ny44NkMxOTYuMzIgMjY2LjI0IDE4Ny4yOCAyNzEuMDkgMTg1Ljc4IDI3OS40M0MxODUuMjEgMjgyLjE2IDE4NS42MSAyODQuOTkgMTg2LjE0IDI4Ny43MEMxODYuMzQgMjg4Ljc4IDE4Ni4xNiAyODkuNzQgMTg1LjQxIDI5MC42MEMxODQuODcgMjkxLjIxIDE4NC40NCAyOTEuOTMgMTgzLjk1IDI5Mi42MUMxODEuMjAgMjkwLjMwIDE3OC40OSAyODkuNTIgMTc1LjE1IDI4OC41MEMxNzQuMzIgMjg4LjI4IDE3My45MCAyODcuNzIgMTczLjgwIDI4Ni44OEMxNzMuNTggMjg0LjkzIDE3My40OSAyODIuOTggMTczLjYxIDI4MS4wM0MxNzQuMTUgMjcxLjIyIDE4MC4yNyAyNjEuNDcgMTg5LjY3IDI1Ny44OUMxOTcuNjcgMjU0Ljg1IDIwOS4zMSAyNTUuNDUgMjE2LjY5IDI2MC43N0MyMTkuMTAgMjYyLjUwIDIyMC43OCAyNjQuMDEgMjIyLjQxIDI2NS43NSIvPjxwYXRoIGQ9Ik0yMDYuMjYgMjc5LjQ3QzIwNi42MyAyODEuMjAgMjA2Ljk1IDI4Mi44NyAyMDcuMjQgMjg0LjYwQzIwOC4zOCAyOTEuMzQgMjA1LjI4IDI5OC40NyAxOTkuMjcgMzAxLjg1QzE5NS4wMSAzMDQuMzIgMTkwLjA3IDMwNS4xMSAxODUuNDQgMzA2LjY3QzE4Ni40MyAyOTkuOTYgMTkxLjA5IDI5NC44NyAxOTYuMzQgMjkwLjk0QzE5MC44OSAyOTMuMTcgMTg2LjY4IDI5Ny43OCAxODQuODcgMzAzLjQwQzE4Mi41NSAzMDAuMzUgMTgxLjEwIDI5Ni4zMSAxNzcuMzcgMjk0LjY2QzE4MC41MyAyOTcuMjQgMTgyLjYyIDMwMC43MyAxODMuNjcgMzA0LjY2QzE3NC42MSAzMDUuNzcgMTY2LjM0IDI5Ni41MCAxNjkuNjQgMjg3LjY4QzE3MS4wMCAyODguNjUgMTcyLjQ1IDI4OS40MiAxNzQuMDYgMjg5Ljg4QzE3Ny40MiAyOTEuMDMgMTgxLjI4IDI5MS44NyAxODMuNTggMjk0Ljc4QzE4My45MSAyOTUuMjEgMTg0LjEzIDI5NS42NyAxODQuNDUgMjk2LjExQzE4Ni4wNiAyOTAuNTAgMTkwLjMyIDI4Ny41MyAxOTUuMzYgMjg1LjE3QzE5OS4wMCAyODMuMjYgMjAyLjYyIDI4MS4zNiAyMDYuMjYgMjc5LjQ3TDIwNi4yNiAyNzkuNDciLz48cGF0aCBkPSJNMjEwLjA1IDI4Mi40NkwyMjAuNjkgMjgyLjQ2QzIyMC42OSAyODIuNDYgMjIwLjY4IDI5NS4xOCAyMjAuNzggMzAxLjA2QzIyMC44MCAzMDIuMTEgMjIwLjM4IDMwMi44NSAyMTkuNTEgMzAzLjQyQzIxNi4xOCAzMDUuNTkgMjEyLjU3IDMwNy4wNSAyMDguNzEgMzA3LjkyQzIwMi43MyAzMDkuMjYgMTk0LjA2IDMwOC41MyAxODkuODggMzA2LjkyQzE5MS42MyAzMDYuNDIgMTk0LjM2IDMwNS42OCAxOTYuMDggMzA1LjExQzE5OS4xOCAzMDQuMDkgMjAxLjg5IDMwMi40MiAyMDQuMTggMzAwLjExQzIwNS4wOCAyOTkuMjAgMjA2LjE0IDI5OC41NSAyMDcuMjcgMjk4LjAxQzIwNy44MCAyOTcuNzUgMjA4LjMyIDI5Ny40OCAyMDguODggMjk3LjI5QzIwOS43MyAyOTYuOTkgMjEwLjA1IDI5Ni4zOCAyMTAuMDQgMjk1LjUyQzIxMC4wNCAyOTEuMTcgMjEwLjA1IDI4Ni44MiAyMTAuMDUgMjgyLjQ2Ii8+PHBhdGggZD0iTTIwNy42NCAzMTEuMTVDMjA4Ljg1IDMxMS4xNSAyMDkuODIgMzEyLjEyIDIwOS44MiAzMTMuMzJDMjA5LjgyIDMxNC41MyAyMDguODUgMzE1LjUwIDIwNy42NCAzMTUuNTBMMTkwLjE1IDMxNS41MEMxODguOTQgMzE1LjUwIDE4Ny45NyAzMTQuNTMgMTg3Ljk3IDMxMy4zMkMxODcuOTcgMzEyLjEyIDE4OC45NCAzMTEuMTUgMTkwLjE1IDMxMS4xNUwyMDcuNjQgMzExLjE1Ii8+PHBhdGggZD0iTTIwNS42NyAzMTYuMzBDMjA2Ljg4IDMxNi4zMCAyMDcuODYgMzE3LjI3IDIwNy44NiAzMTguNDdDMjA3Ljg2IDMxOS42OCAyMDYuODggMzIwLjY1IDIwNS42NyAzMjAuNjVMMTkyLjEyIDMyMC42NUMxOTAuOTEgMzIwLjY1IDE4OS45NCAzMTkuNjggMTg5Ljk0IDMxOC40N0MxODkuOTQgMzE3LjI3IDE5MC45MSAzMTYuMzAgMTkyLjEyIDMxNi4zMEwyMDUuNjcgMzE2LjMwIi8+PHBhdGggZD0iTTIwNS43OCAzMjMuNTlDMjA1Ljc4IDMyNC44OSAyMDQuNjEgMzI1LjQ0IDIwNC4wNiAzMjUuNDRDMjAzLjM1IDMyNS40NCAyMDIuNzAgMzI1LjgzIDIwMi4zNyAzMjYuNDZDMjAyLjA0IDMyNy4wOCAyMDEuNDcgMzI3LjcwIDIwMC40NCAzMjcuNzBMMTk3LjM1IDMyNy43MEMxOTYuMzEgMzI3LjcwIDE5NS43MSAzMjcuMDMgMTk1LjM4IDMyNi40M0MxOTUuMDUgMzI1LjgyIDE5NC40MSAzMjUuNDQgMTkzLjcxIDMyNS40NEwxOTMuNjkgMzI1LjQ0QzE5Mi42MCAzMjUuNDQgMTkyLjAxIDMyNC40OCAxOTIuMDEgMzIzLjQ0QzE5Mi4wMSAzMjIuNzUgMTkyLjI0IDMyMi4zOSAxOTIuNjAgMzIyLjAzQzE5Mi45NiAzMjEuNjcgMTkzLjQ2IDMyMS40NCAxOTQuMDEgMzIxLjQ0TDIwMy43OCAzMjEuNDRDMjA0Ljg4IDMyMS40NCAyMDUuNzggMzIyLjI1IDIwNS43OCAzMjMuNTlMMjA1Ljc4IDMyMy41OSIvPjwvc3ZnPg==\",\"aqua\":\"data:image/png;base64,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\",\"club\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE1MC41NSAyMzkuMDMgMjY1LjQ4IDk0LjkxIiBmaWxsPSIjZmZmZmZmIj48cGF0aCBkPSJNMzU2Ljk0IDMyMi44M0MzNTYuOTQgMzE2LjkxIDM2MS4xMSAzMTIuNzEgMzY3LjA2IDMxMi43MUMzNjkuODQgMzEyLjcxIDM3Mi4zMiAzMTMuNzQgMzc0LjI0IDMxNS43MUwzNzIuMzggMzE3LjM4QzM3MS4wMSAzMTUuOTYgMzY5LjIzIDMxNS4yNCAzNjcuMTUgMzE1LjI0QzM2Mi43MiAzMTUuMjQgMzU5LjY2IDMxOC4zMyAzNTkuNjYgMzIyLjgzQzM1OS42NiAzMjcuMzMgMzYyLjcyIDMzMC40MiAzNjcuMTUgMzMwLjQyQzM2OS4xNyAzMzAuNDIgMzcxLjE1IDMyOS42NCAzNzIuNTcgMzI4LjI1TDM3NC4zNSAzMzAuMDVDMzcyLjQzIDMzMS45NCAzNjkuOTUgMzMyLjk0IDM2Ny4wNiAzMzIuOTRDMzYxLjEwIDMzMi45NCAzNTYuOTQgMzI4Ljc1IDM1Ni45NCAzMjIuODMiLz48cGF0aCBkPSJNMzc3LjI0IDMxMy4xMGgyLjU5djE5LjQ1aC0yLjU5WiIvPjxwYXRoIGQ9Ik0zOTYuNjEgMzE4LjgzTDM5Ni42MSAzMzIuNTZMMzk0LjMwIDMzMi41NkwzOTQuMjggMzMwLjYxQzM5My4xMCAzMzIuMDYgMzkxLjQwIDMzMi44MSAzODkuNDUgMzMyLjgxQzM4NS45MiAzMzIuODEgMzgzLjY0IDMzMC4zMyAzODMuNjQgMzI2LjQ0TDM4My42NCAzMTguODNMMzg2LjIzIDMxOC44M0wzODYuMjMgMzI2LjI3QzM4Ni4yMyAzMjguOTIgMzg3LjU2IDMzMC40MiAzODkuODIgMzMwLjQyQzM5Mi4zMyAzMzAuNDIgMzk0LjAyIDMyOC42MSAzOTQuMDIgMzI2LjE0TDM5NC4wMiAzMTguODNMMzk2LjYxIDMxOC44MyIvPjxwYXRoIGQ9Ik00MTUuMDMgMzI1LjY5QzQxNS4wMyAzMzAuMDMgNDEyLjE2IDMzMi44NiA0MDguMjEgMzMyLjg2QzQwNS45MiAzMzIuODYgNDA0LjAxIDMzMS45NyA0MDIuOTUgMzMwLjUzTDQwMi45MiAzMzIuNTZMNDAwLjYyIDMzMi41Nkw0MDAuNjIgMzEzLjEwTDQwMy4yMCAzMTMuMTBMNDAzLjIwIDMyMC41NUM0MDQuMjggMzE5LjI3IDQwNi4xMCAzMTguNTIgNDA4LjIxIDMxOC41MkM0MTIuMTYgMzE4LjUyIDQxNS4wMyAzMjEuMzYgNDE1LjAzIDMyNS42OU00MTIuNDQgMzI1LjY5QzQxMi40NCAzMjIuODkgNDEwLjU1IDMyMC45MSA0MDcuODIgMzIwLjkxQzQwNS4xMCAzMjAuOTEgNDAzLjIwIDMyMi44OCA0MDMuMjAgMzI1LjY5QzQwMy4yMCAzMjguNTAgNDA1LjEyIDMzMC40NyA0MDcuODIgMzMwLjQ3QzQxMC41MiAzMzAuNDcgNDEyLjQ0IDMyOC41MCA0MTIuNDQgMzI1LjY5Ii8+PHBhdGggZD0iTTQxNC4wOCAyOTguODhMNDAyLjM3IDI5OC44OEM0MDIuMzYgMjg5LjU1IDQwMi4zNyAyODAuMDQgNDAyLjMzIDI3MC43MEM0MDIuMzEgMjY1LjA0IDM5Ny44NiAyNjAuNTUgMzkyLjI4IDI2MC41MEMzODYuNzQgMjYwLjQ0IDM4Mi4yMCAyNjQuOTUgMzgyLjE5IDI3MC41OUMzODIuMTAgMjgwLjAzIDM4Mi4zMCAyODkuNDQgMzgyLjEwIDI5OC44OEwzNzAuNzcgMjk4Ljg4QzM3MC40NSAyODkuNTIgMzcwLjY5IDI4Mi4wNyAzNzAuNjYgMjcyLjcwQzM3MC42MyAyNTcuMTkgMzc5Ljc0IDI0OC45MyAzOTIuMzQgMjQ4Ljk0QzQwNC44MiAyNDguOTQgNDE0LjA4IDI1Ny4wOCA0MTQuMDggMjcyLjQ4QzQxNC4wOCAyNzIuNDggNDEzLjk4IDI5NC44MCA0MTQuMDggMjk4Ljg4Ii8+PHBhdGggZD0iTTI3MC4xNyAyNzkuMDhDMjcyLjU1IDI5MC42MiAyODkuMDEgMjkxLjE0IDI5NC45NyAyODEuOTdDMjk1Ljk4IDI4MC4zNyAyOTYuMDMgMjgwLjM3IDI5Ny43NiAyODAuMTdDMzAxLjI2IDI3OS43NCAzMDcuOTAgMjc4LjgyIDMwNy45MCAyNzguODJDMzA1LjczIDI4OS41NyAyOTYuOTAgMjk3LjY5IDI4NS44OCAyOTguODRDMjYyLjExIDMwMS4zMSAyNDkuMTIgMjc2LjY2IDI2Mi40NCAyNTcuMzBDMjc0Ljg4IDI0MC4wMyAzMDEuNTkgMjQ1LjU5IDMwNy40NiAyNjYuMTJDMzA4LjA5IDI2OC4zMSAzMDguMzYgMjcwLjcwIDMwOC41MyAyNzMuMDVDMjk1LjQ5IDI3NS4xMCAyODMuMTMgMjc3LjA0IDI3MC4xNyAyNzkuMDhMMjcwLjE3IDI3OS4wOE0yOTQuOTQgMjY2LjAwQzI5MC4zNCAyNTMuNDQgMjY5LjY1IDI1Ni4wOSAyNjkuMjAgMjcwLjA0QzI3Ny45NCAyNjguNjcgMjg2LjM5IDI2Ny4zNCAyOTQuOTQgMjY2LjAwIi8+PHBhdGggZD0iTTMyNi44MCAyNzkuMDhDMzI5LjE3IDI5MC42MiAzNDUuNjMgMjkxLjE0IDM1MS41OSAyODEuOTdDMzUyLjYwIDI4MC4zNyAzNTIuNjYgMjgwLjM3IDM1NC4zOSAyODAuMTdDMzU3Ljg5IDI3OS43NCAzNjQuNTMgMjc4LjgyIDM2NC41MyAyNzguODJDMzYyLjM2IDI4OS41NyAzNTMuNTMgMjk3LjY5IDM0Mi41MSAyOTguODRDMzE4Ljc0IDMwMS4zMSAzMDUuNzQgMjc2LjY2IDMxOS4wNyAyNTcuMzBDMzMxLjUxIDI0MC4wMyAzNTguMjIgMjQ1LjU5IDM2NC4wOSAyNjYuMTJDMzY0LjcxIDI2OC4zMSAzNjQuOTkgMjcwLjcwIDM2NS4xNSAyNzMuMDVDMzUyLjEyIDI3NS4xMCAzMzkuNzUgMjc3LjA0IDMyNi44MCAyNzkuMDhMMzI2LjgwIDI3OS4wOE0zNTEuNTcgMjY2LjAwQzM0Ni45NyAyNTMuNDQgMzI2LjI4IDI1Ni4wOSAzMjUuODQgMjcwLjA0QzMzNC41NyAyNjguNjcgMzQzLjAxIDI2Ny4zNCAzNTEuNTcgMjY2LjAwIi8+PHBhdGggZD0iTTI1NC44MSAyNDkuNTJMMjU0LjgxIDI2MC4yM0MyNTQuODEgMjYwLjIzIDI1My41OSAyNjAuMzYgMjUyLjk3IDI2MC40OEMyNTAuOTUgMjYwLjg2IDI0OC45OCAyNjEuMzggMjQ3LjIyIDI2Mi41MkMyNDQuOTEgMjY0LjAyIDI0My43NyAyNjYuMjMgMjQzLjQ1IDI2OC44N0MyNDMuMjQgMjcwLjY1IDI0My4yMiAyNzIuNDUgMjQzLjIwIDI3NC4yNEMyNDMuMTIgMjgxLjkyIDI0My4wMCAyOTguNzYgMjQzLjAwIDI5OC43NkwyMzEuNzYgMjk4Ljc2QzIzMS43NiAyOTguNzYgMjMxLjc1IDI4MS4yNyAyMzEuODQgMjczLjA5QzIzMS45MCAyNjYuNTIgMjMyLjk5IDI2MC42NiAyMzcuNjEgMjU1Ljg3QzI0MS4zMiAyNTIuMDIgMjQ2Ljk5IDI1MC4yMCAyNTIuMjQgMjQ5LjcwQzI1My4wNSAyNDkuNjIgMjUzLjg3IDI0OS41OCAyNTQuODEgMjQ5LjUyTDI1NC44MSAyNDkuNTIiLz48cGF0aCBkPSJNMTUzLjE2IDI2Ni4zNmgxMC44M3YzMi40MWgtMTAuODNaIi8+PHBhdGggZD0iTTE2NS41OSAyNTQuMzFDMTY1LjU5IDI1OC4xOCAxNjIuNDUgMjYxLjMyIDE1OC41NyAyNjEuMzJDMTU0LjcwIDI2MS4zMiAxNTEuNTUgMjU4LjE4IDE1MS41NSAyNTQuMzFDMTUxLjU1IDI1MC40NCAxNTQuNzAgMjQ3LjMwIDE1OC41NyAyNDcuMzBDMTYyLjQ1IDI0Ny4zMCAxNjUuNTkgMjUwLjQ0IDE2NS41OSAyNTQuMzEiLz48cGF0aCBkPSJNMjIyLjIxIDI1Ny44NUMyMTkuNzEgMjYwLjE1IDIxNi41MiAyNjMuMDEgMjE0LjA1IDI2NS4yOUMyMTEuMzAgMjYyLjU5IDIwOC4wMyAyNjAuNTYgMjA0LjE4IDI1OS45NUMxOTYuMjMgMjU4LjM0IDE4Ny4yNCAyNjMuMTYgMTg1Ljc1IDI3MS40N0MxODUuMTggMjc0LjE5IDE4NS41NyAyNzcuMDAgMTg2LjEwIDI3OS43MEMxODYuMzAgMjgwLjc4IDE4Ni4xMiAyODEuNzMgMTg1LjM3IDI4Mi41OEMxODQuODMgMjgzLjIwIDE4NC40MSAyODMuOTEgMTgzLjkyIDI4NC41OUMxODEuMTkgMjgyLjI5IDE3OC40OCAyODEuNTEgMTc1LjE1IDI4MC41MEMxNzQuMzMgMjgwLjI3IDE3My45MiAyNzkuNzIgMTczLjgyIDI3OC44OEMxNzMuNTkgMjc2Ljk1IDE3My41MSAyNzUuMDEgMTczLjYzIDI3My4wNkMxNzQuMTYgMjYzLjI5IDE4MC4yNiAyNTMuNTkgMTg5LjYyIDI1MC4wM0MxOTcuNTggMjQ3LjAwIDIwOS4xNyAyNDcuNTkgMjE2LjUyIDI1Mi44OUMyMTguOTEgMjU0LjYxIDIyMC41OSAyNTYuMTEgMjIyLjIxIDI1Ny44NSIvPjxwYXRoIGQ9Ik0yMDYuMTMgMjcxLjUwQzIwNi41MCAyNzMuMjMgMjA2LjgyIDI3NC44OSAyMDcuMTEgMjc2LjYyQzIwOC4yNSAyODMuMzIgMjA1LjE2IDI5MC40MiAxOTkuMTggMjkzLjc5QzE5NC45MyAyOTYuMjQgMTkwLjAxIDI5Ny4wMyAxODUuNDAgMjk4LjU4QzE4Ni4zOSAyOTEuOTAgMTkxLjAzIDI4Ni44NCAxOTYuMjYgMjgyLjkyQzE5MC44MyAyODUuMTUgMTg2LjY0IDI4OS43MyAxODQuODMgMjk1LjMzQzE4Mi41MiAyOTIuMjkgMTgxLjA4IDI4OC4yNyAxNzcuMzcgMjg2LjYzQzE4MC41MSAyODkuMjAgMTgyLjYwIDI5Mi42NyAxODMuNjQgMjk2LjU4QzE3NC42MyAyOTcuNjkgMTY2LjM5IDI4OC40NiAxNjkuNjcgMjc5LjY4QzE3MS4wMiAyODAuNjUgMTcyLjQ2IDI4MS40MSAxNzQuMDcgMjgxLjg3QzE3Ny40MSAyODMuMDEgMTgxLjI2IDI4My44NSAxODMuNTYgMjg2Ljc1QzE4My44OCAyODcuMTcgMTg0LjEwIDI4Ny42NCAxODQuNDIgMjg4LjA3QzE4Ni4wMiAyODIuNDggMTkwLjI2IDI3OS41MyAxOTUuMjggMjc3LjE4QzE5OC45MCAyNzUuMjggMjAyLjUxIDI3My4zOSAyMDYuMTMgMjcxLjUwTDIwNi4xMyAyNzEuNTAiLz48cGF0aCBkPSJNMjA5LjkwIDI3NC40OEwyMjAuNTAgMjc0LjQ4QzIyMC41MCAyNzQuNDggMjIwLjQ5IDI4Ny4xNSAyMjAuNTkgMjkzLjAwQzIyMC42MSAyOTQuMDUgMjIwLjE5IDI5NC43OCAyMTkuMzIgMjk1LjM1QzIxNi4wMSAyOTcuNTEgMjEyLjQyIDI5OC45NyAyMDguNTcgMjk5LjgzQzIwMi42MiAzMDEuMTcgMTkzLjk5IDMwMC40MyAxODkuODIgMjk4LjgzQzE5MS41NyAyOTguMzQgMTk0LjI4IDI5Ny42MCAxOTYuMDAgMjk3LjAzQzE5OS4wOCAyOTYuMDIgMjAxLjc4IDI5NC4zNiAyMDQuMDYgMjkyLjA1QzIwNC45NiAyOTEuMTUgMjA2LjAxIDI5MC41MCAyMDcuMTQgMjg5Ljk2QzIwNy42NyAyODkuNzEgMjA4LjE5IDI4OS40NCAyMDguNzQgMjg5LjI0QzIwOS41OSAyODguOTQgMjA5LjkxIDI4OC4zNCAyMDkuOTAgMjg3LjQ5QzIwOS45MCAyODMuMTUgMjA5LjkxIDI3OC44MiAyMDkuOTAgMjc0LjQ4Ii8+PHBhdGggZD0iTTIwNy41MSAzMDMuMDRDMjA4LjcxIDMwMy4wNCAyMDkuNjggMzA0LjAxIDIwOS42OCAzMDUuMjFDMjA5LjY4IDMwNi40MSAyMDguNzEgMzA3LjM4IDIwNy41MSAzMDcuMzhMMTkwLjA5IDMwNy4zOEMxODguODkgMzA3LjM4IDE4Ny45MiAzMDYuNDEgMTg3LjkyIDMwNS4yMUMxODcuOTIgMzA0LjAxIDE4OC44OSAzMDMuMDQgMTkwLjA5IDMwMy4wNEwyMDcuNTEgMzAzLjA0Ii8+PHBhdGggZD0iTTIwNS41NSAzMDguMTdDMjA2Ljc1IDMwOC4xNyAyMDcuNzIgMzA5LjE0IDIwNy43MiAzMTAuMzRDMjA3LjcyIDMxMS41MyAyMDYuNzUgMzEyLjUwIDIwNS41NSAzMTIuNTBMMTkyLjA1IDMxMi41MEMxOTAuODUgMzEyLjUwIDE4OS44OCAzMTEuNTMgMTg5Ljg4IDMxMC4zNEMxODkuODggMzA5LjE0IDE5MC44NSAzMDguMTcgMTkyLjA1IDMwOC4xN0wyMDUuNTUgMzA4LjE3Ii8+PHBhdGggZD0iTTIwNS42NSAzMTUuNDNDMjA1LjY1IDMxNi43MyAyMDQuNDkgMzE3LjI3IDIwMy45NCAzMTcuMjdDMjAzLjI0IDMxNy4yNyAyMDIuNTkgMzE3LjY2IDIwMi4yNiAzMTguMjhDMjAxLjkzIDMxOC45MCAyMDEuMzYgMzE5LjUyIDIwMC4zNCAzMTkuNTJMMTk3LjI2IDMxOS41MkMxOTYuMjMgMzE5LjUyIDE5NS42MyAzMTguODYgMTk1LjMwIDMxOC4yNUMxOTQuOTcgMzE3LjY1IDE5NC4zMyAzMTcuMjcgMTkzLjY0IDMxNy4yN0wxOTMuNjIgMzE3LjI3QzE5Mi41NCAzMTcuMjcgMTkxLjk1IDMxNi4zMSAxOTEuOTUgMzE1LjI4QzE5MS45NSAzMTQuNTkgMTkyLjE3IDMxNC4yNCAxOTIuNTMgMzEzLjg4QzE5Mi44OSAzMTMuNTIgMTkzLjM5IDMxMy4yOSAxOTMuOTQgMzEzLjI5TDIwMy42NiAzMTMuMjlDMjA0Ljc2IDMxMy4yOSAyMDUuNjUgMzE0LjEwIDIwNS42NSAzMTUuNDNMMjA1LjY1IDMxNS40MyIvPjwvc3ZnPg==\",\"telecom\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE2OC43NSAyMjkuODEgMTgzLjA2IDU4LjE0IiBmaWxsPSIjZmZmZmZmIj48cGF0aCBkPSJNMjg3Ljc1IDI3Ni43MUwyODMuOTAgMjc2LjcxTDI4My45MCAyODYuNzJMMjgxLjQ4IDI4Ni43MkwyODEuNDggMjc2LjcxTDI3Ny42NCAyNzYuNzFMMjc3LjY0IDI3NC41NkwyODcuNzUgMjc0LjU2TDI4Ny43NSAyNzYuNzEiLz48cGF0aCBkPSJNMjk1LjkwIDI4My4xOUwyODkuMjggMjgzLjE5QzI4OS40MyAyODQuMjcgMjkwLjM3IDI4NC45OCAyOTEuNzYgMjg0Ljk4QzI5Mi42OSAyODQuOTggMjkzLjYxIDI4NC42NyAyOTQuMTYgMjg0LjE2TDI5NS40NSAyODUuNDhDMjk0LjU1IDI4Ni40MCAyOTMuMTcgMjg2Ljk0IDI5MS42OCAyODYuOTRDMjg4Ljc3IDI4Ni45NCAyODYuOTMgMjg1LjE5IDI4Ni45MyAyODIuNDRDMjg2LjkzIDI3OS43MCAyODguNzYgMjc3Ljk2IDI5MS40NSAyNzcuOTZDMjk0LjU2IDI3Ny45NiAyOTYuMjkgMjgwLjAxIDI5NS45MCAyODMuMTlMMjk1LjkwIDI4My4xOU0yODkuMzEgMjgxLjY2TDI5My43MyAyODEuNjZDMjkzLjY1IDI4MC41NSAyOTIuODEgMjc5Ljg2IDI5MS41MiAyNzkuODZDMjkwLjMwIDI3OS44NiAyODkuNDggMjgwLjUyIDI4OS4zMSAyODEuNjYiLz48cGF0aCBkPSJNMjk3LjU5IDI3NC41NmgyLjMxdjEyLjE2aC0yLjMxWiIvPjxwYXRoIGQ9Ik0zMTAuNTggMjgzLjE5TDMwMy45NiAyODMuMTlDMzA0LjEyIDI4NC4yNyAzMDUuMDUgMjg0Ljk4IDMwNi40NSAyODQuOThDMzA3LjM3IDI4NC45OCAzMDguMjggMjg0LjY3IDMwOC44NSAyODQuMTZMMzEwLjEzIDI4NS40OEMzMDkuMjMgMjg2LjQwIDMwNy44NSAyODYuOTQgMzA2LjM2IDI4Ni45NEMzMDMuNDUgMjg2Ljk0IDMwMS42MSAyODUuMTkgMzAxLjYxIDI4Mi40NEMzMDEuNjEgMjc5LjcwIDMwMy40MyAyNzcuOTYgMzA2LjEzIDI3Ny45NkMzMDkuMjQgMjc3Ljk2IDMxMC45NiAyODAuMDEgMzEwLjU4IDI4My4xOUwzMTAuNTggMjgzLjE5TTMwMy45OSAyODEuNjZMMzA4LjQxIDI4MS42NkMzMDguMzIgMjgwLjU1IDMwNy40OSAyNzkuODYgMzA2LjIwIDI3OS44NkMzMDQuOTggMjc5Ljg2IDMwNC4xNiAyODAuNTIgMzAzLjk5IDI4MS42NkwzMDMuOTkgMjgxLjY2Ii8+PHBhdGggZD0iTTMxMS43NSAyODIuNDNDMzExLjc1IDI3OS43NSAzMTMuNjEgMjc3Ljk1IDMxNi4zNyAyNzcuOTVDMzE3LjY1IDI3Ny45NSAzMTguNzUgMjc4LjQwIDMxOS42OCAyNzkuMjhMMzE4LjM0IDI4MC43M0MzMTcuODUgMjgwLjI0IDMxNy4xNyAyNzkuOTYgMzE2LjQ2IDI3OS45NkMzMTUuMDMgMjc5Ljk2IDMxNC4wNCAyODAuOTcgMzE0LjA0IDI4Mi40M0MzMTQuMDQgMjgzLjg5IDMxNS4wMiAyODQuODkgMzE2LjQ2IDI4NC44OUMzMTcuMjMgMjg0Ljg5IDMxNy45MiAyODQuNjAgMzE4LjQ0IDI4NC4wNkwzMTkuODAgMjg1LjUyQzMxOC44MiAyODYuNDYgMzE3LjczIDI4Ni45MSAzMTYuNDEgMjg2LjkxQzMxMy41OCAyODYuOTEgMzExLjc1IDI4NS4xNSAzMTEuNzUgMjgyLjQzTDMxMS43NSAyODIuNDMiLz48cGF0aCBkPSJNMzIwLjUyIDI4Mi40M0MzMjAuNTIgMjc5LjgxIDMyMi4zMiAyNzcuOTUgMzI1LjE1IDI3Ny45NUMzMjcuOTkgMjc3Ljk1IDMyOS44MCAyNzkuODEgMzI5LjgwIDI4Mi40M0MzMjkuODAgMjg1LjA1IDMyNy45OSAyODYuOTEgMzI1LjE1IDI4Ni45MUMzMjIuMzIgMjg2LjkxIDMyMC41MiAyODUuMDUgMzIwLjUyIDI4Mi40M00zMjcuNTEgMjgyLjQzQzMyNy41MSAyODEuMDYgMzI2LjU4IDI3OS45NiAzMjUuMTUgMjc5Ljk2QzMyMy43MyAyNzkuOTYgMzIyLjgxIDI4MS4wNiAzMjIuODEgMjgyLjQzQzMyMi44MSAyODMuODAgMzIzLjczIDI4NC44OSAzMjUuMTUgMjg0Ljg5QzMyNi41OCAyODQuODkgMzI3LjUxIDI4My44MCAzMjcuNTEgMjgyLjQzIi8+PHBhdGggZD0iTTM0NS4zNSAyODEuNjFMMzQ1LjM1IDI4Ni43MkwzNDMuMDQgMjg2LjcyTDM0My4wNCAyODEuODdDMzQzLjA0IDI4MC42NiAzNDIuNDcgMjc5Ljk4IDM0MS40MyAyNzkuOThDMzQwLjMyIDI3OS45OCAzMzkuNTcgMjgwLjc4IDMzOS41NyAyODEuOTlMMzM5LjU3IDI4Ni43MkwzMzcuMjggMjg2LjcyTDMzNy4yOCAyODEuODdDMzM3LjI4IDI4MC42NiAzMzYuNzAgMjc5Ljk4IDMzNS42OCAyNzkuOThDMzM0LjU3IDI3OS45OCAzMzMuODIgMjgwLjc4IDMzMy44MiAyODEuOTlMMzMzLjgyIDI4Ni43MkwzMzEuNTAgMjg2LjcyTDMzMS41MCAyNzguMTRMMzMzLjUxIDI3OC4xNEwzMzMuNjYgMjc5LjE0QzMzNC4yNCAyNzguNDAgMzM1LjEwIDI3Ny45NiAzMzYuMTEgMjc3Ljk2QzMzNy4zMCAyNzcuOTYgMzM4LjI3IDI3OC41MCAzMzguNzkgMjc5LjM5QzMzOS40NyAyNzguNDUgMzQwLjQ4IDI3Ny45NiAzNDEuODAgMjc3Ljk2QzM0My45OSAyNzcuOTYgMzQ1LjM1IDI3OS4zNCAzNDUuMzUgMjgxLjYxIi8+PHBhdGggZD0iTTM0Ny4yMSAyODUuNTdDMzQ3LjIxIDI4NC44MSAzNDcuNzggMjg0LjI1IDM0OC41NyAyODQuMjVDMzQ5LjM1IDI4NC4yNSAzNDkuOTQgMjg0LjgxIDM0OS45NCAyODUuNTdDMzQ5Ljk0IDI4Ni4zNCAzNDkuMzcgMjg2Ljg3IDM0OC41NyAyODYuODdDMzQ3Ljc3IDI4Ni44NyAzNDcuMjEgMjg2LjMzIDM0Ny4yMSAyODUuNTciLz48cGF0aCBkPSJNMzUwLjgxIDI3MS4zOEwzNDIuNzMgMjcxLjM4QzM0Mi43MyAyNjQuOTQgMzQyLjczIDI1OC4zOSAzNDIuNzEgMjUxLjk1QzM0Mi43MCAyNDguMDUgMzM5LjYzIDI0NC45NSAzMzUuNzggMjQ0LjkxQzMzMS45NiAyNDQuODggMzI4LjgyIDI0Ny45OCAzMjguODEgMjUxLjg3QzMyOC43NSAyNTguMzggMzI4Ljg5IDI2NC44NyAzMjguNzYgMjcxLjM4TDMyMC45NCAyNzEuMzhDMzIwLjcyIDI2NC45MyAzMjAuODkgMjU5Ljc5IDMyMC44NiAyNTMuMzNDMzIwLjg0IDI0Mi42NCAzMjcuMTMgMjM2Ljk0IDMzNS44MiAyMzYuOTVDMzQ0LjQyIDIzNi45NSAzNTAuODEgMjQyLjU2IDM1MC44MSAyNTMuMThDMzUwLjgxIDI1My4xOCAzNTAuNzUgMjY4LjU3IDM1MC44MSAyNzEuMzgiLz48cGF0aCBkPSJNMjUxLjU1IDI1Ny43M0MyNTMuMjAgMjY1LjY5IDI2NC41NSAyNjYuMDUgMjY4LjY3IDI1OS43MkMyNjkuMzYgMjU4LjYxIDI2OS4zOSAyNTguNjEgMjcwLjU5IDI1OC40OEMyNzMuMDAgMjU4LjE4IDI3Ny41OCAyNTcuNTQgMjc3LjU4IDI1Ny41NEMyNzYuMDggMjY0Ljk2IDI2OS45OSAyNzAuNTYgMjYyLjM5IDI3MS4zNUMyNDYuMDAgMjczLjA1IDIzNy4wNCAyNTYuMDYgMjQ2LjIzIDI0Mi43MUMyNTQuODEgMjMwLjgxIDI3My4yMyAyMzQuNjQgMjc3LjI4IDI0OC43OUMyNzcuNzEgMjUwLjMwIDI3Ny45MCAyNTEuOTUgMjc4LjAxIDI1My41N0MyNjkuMDIgMjU0Ljk4IDI2MC41MCAyNTYuMzIgMjUxLjU2IDI1Ny43M0wyNTEuNTUgMjU3LjczTTI2OC42NCAyNDguNzFDMjY1LjQ3IDI0MC4wNSAyNTEuMjAgMjQxLjg4IDI1MC44OSAyNTEuNDlDMjU2LjkyIDI1MC41NSAyNjIuNzQgMjQ5LjY0IDI2OC42NCAyNDguNzEiLz48cGF0aCBkPSJNMjkwLjYxIDI1Ny43M0MyOTIuMjYgMjY1LjY5IDMwMy42MCAyNjYuMDUgMzA3LjcxIDI1OS43MkMzMDguNDEgMjU4LjYxIDMwOC40NSAyNTguNjEgMzA5LjY0IDI1OC40OEMzMTIuMDYgMjU4LjE4IDMxNi42NCAyNTcuNTQgMzE2LjY0IDI1Ny41NEMzMTUuMTQgMjY0Ljk2IDMwOS4wNSAyNzAuNTYgMzAxLjQ0IDI3MS4zNUMyODUuMDYgMjczLjA1IDI3Ni4wOSAyNTYuMDYgMjg1LjI5IDI0Mi43MUMyOTMuODcgMjMwLjgxIDMxMi4yOSAyMzQuNjQgMzE2LjMzIDI0OC43OUMzMTYuNzYgMjUwLjMwIDMxNi45NSAyNTEuOTUgMzE3LjA3IDI1My41N0MzMDguMDggMjU0Ljk4IDI5OS41NCAyNTYuMzIgMjkwLjYxIDI1Ny43M0wyOTAuNjEgMjU3LjczTTMwNy43MCAyNDguNzFDMzA0LjUzIDI0MC4wNSAyOTAuMjYgMjQxLjg4IDI4OS45NSAyNTEuNDlDMjk1Ljk3IDI1MC41NSAzMDEuODAgMjQ5LjY0IDMwNy43MCAyNDguNzEiLz48cGF0aCBkPSJNMjQwLjk3IDIzNy4zNEwyNDAuOTcgMjQ0LjczQzI0MC45NyAyNDQuNzMgMjQwLjEyIDI0NC44MiAyMzkuNzAgMjQ0LjkwQzIzOC4zMCAyNDUuMTcgMjM2Ljk0IDI0NS41MiAyMzUuNzMgMjQ2LjMxQzIzNC4xNCAyNDcuMzQgMjMzLjM1IDI0OC44NyAyMzMuMTMgMjUwLjY5QzIzMi45OCAyNTEuOTEgMjMyLjk3IDI1My4xNiAyMzIuOTYgMjU0LjM5QzIzMi45MCAyNTkuNjggMjMyLjgyIDI3MS4zMCAyMzIuODIgMjcxLjMwTDIyNS4wNyAyNzEuMzBDMjI1LjA3IDI3MS4zMCAyMjUuMDYgMjU5LjI0IDIyNS4xMiAyNTMuNjBDMjI1LjE3IDI0OS4wNyAyMjUuOTEgMjQ1LjAzIDIyOS4xMCAyNDEuNzNDMjMxLjY2IDIzOS4wNyAyMzUuNTcgMjM3LjgyIDIzOS4xOSAyMzcuNDdDMjM5Ljc1IDIzNy40MiAyNDAuMzEgMjM3LjM5IDI0MC45NyAyMzcuMzRMMjQwLjk3IDIzNy4zNCIvPjxwYXRoIGQ9Ik0xNzAuODUgMjcxLjMwTDE3OC4zMyAyNzEuMzBMMTc4LjMzIDI0OC45NkwxNzAuODUgMjQ4Ljk2TDE3MC44NSAyNzEuMzAiLz48cGF0aCBkPSJNMTc5LjQzIDI0MC42NUMxNzkuNDMgMjQzLjMyIDE3Ny4yNiAyNDUuNDggMTc0LjU5IDI0NS40OEMxNzEuOTIgMjQ1LjQ4IDE2OS43NSAyNDMuMzIgMTY5Ljc1IDI0MC42NUMxNjkuNzUgMjM3Ljk4IDE3MS45MiAyMzUuODEgMTc0LjU5IDIzNS44MUMxNzcuMjYgMjM1LjgxIDE3OS40MyAyMzcuOTggMTc5LjQzIDI0MC42NSIvPjxwYXRoIGQ9Ik0yMTguNDggMjQzLjA5QzIxNi43NiAyNDQuNjcgMjE0LjU2IDI0Ni42NSAyMTIuODUgMjQ4LjIyQzIxMC45NSAyNDYuMzYgMjA4LjcwIDI0NC45NiAyMDYuMDUgMjQ0LjU0QzIwMC41NiAyNDMuNDMgMTk0LjM2IDI0Ni43NSAxOTMuMzMgMjUyLjQ4QzE5Mi45NCAyNTQuMzUgMTkzLjIxIDI1Ni4zMCAxOTMuNTggMjU4LjE2QzE5My43MSAyNTguOTAgMTkzLjU5IDI1OS41NSAxOTMuMDcgMjYwLjE0QzE5Mi43MCAyNjAuNTcgMTkyLjQxIDI2MS4wNiAxOTIuMDcgMjYxLjUzQzE5MC4xOSAyNTkuOTQgMTg4LjMyIDI1OS40MSAxODYuMDMgMjU4LjcxQzE4NS40NiAyNTguNTUgMTg1LjE3IDI1OC4xNyAxODUuMTAgMjU3LjU5QzE4NC45NSAyNTYuMjYgMTg0Ljg5IDI1NC45MiAxODQuOTcgMjUzLjU4QzE4NS4zNCAyNDYuODQgMTg5LjU0IDI0MC4xNSAxOTYuMDAgMjM3LjcwQzIwMS40OSAyMzUuNjEgMjA5LjQ4IDIzNi4wMiAyMTQuNTYgMjM5LjY3QzIxNi4yMSAyNDAuODYgMjE3LjM2IDI0MS44OSAyMTguNDggMjQzLjA5Ii8+PHBhdGggZD0iTTIwNy4zOSAyNTIuNTBDMjA3LjY1IDI1My43MCAyMDcuODcgMjU0Ljg0IDIwOC4wNiAyNTYuMDNDMjA4Ljg1IDI2MC42NSAyMDYuNzIgMjY1LjU1IDIwMi41OSAyNjcuODdDMTk5LjY3IDI2OS41NiAxOTYuMjcgMjcwLjEwIDE5My4wOSAyNzEuMTdDMTkzLjc4IDI2Ni41NyAxOTYuOTcgMjYzLjA3IDIwMC41OCAyNjAuMzhDMTk2Ljg0IDI2MS45MSAxOTMuOTQgMjY1LjA3IDE5Mi43MCAyNjguOTNDMTkxLjExIDI2Ni44NCAxOTAuMTEgMjY0LjA2IDE4Ny41NSAyNjIuOTRDMTg5LjcyIDI2NC43MCAxOTEuMTYgMjY3LjEwIDE5MS44OCAyNjkuNzlDMTg1LjY2IDI3MC41NiAxNzkuOTggMjY0LjIwIDE4Mi4yNSAyNTguMTRDMTgzLjE4IDI1OC44MSAxODQuMTcgMjU5LjMzIDE4NS4yOCAyNTkuNjVDMTg3LjU5IDI2MC40NCAxOTAuMjQgMjYxLjAyIDE5MS44MiAyNjMuMDJDMTkyLjA0IDI2My4zMSAxOTIuMjAgMjYzLjYzIDE5Mi40MiAyNjMuOTNDMTkzLjUyIDI2MC4wNyAxOTYuNDUgMjU4LjA0IDE5OS45MSAyNTYuNDJDMjAyLjQwIDI1NS4xMSAyMDQuODkgMjUzLjgwIDIwNy4zOSAyNTIuNTBMMjA3LjM5IDI1Mi41MCIvPjxwYXRoIGQ9Ik0yMDkuOTkgMjU0LjU2TDIxNy4zMCAyNTQuNTZDMjE3LjMwIDI1NC41NiAyMTcuMzAgMjYzLjI5IDIxNy4zNiAyNjcuMzJDMjE3LjM4IDI2OC4wNSAyMTcuMDkgMjY4LjU1IDIxNi40OSAyNjguOTVDMjE0LjIxIDI3MC40NCAyMTEuNzMgMjcxLjQ0IDIwOS4wNyAyNzIuMDNDMjA0Ljk3IDI3Mi45NiAxOTkuMDEgMjcyLjQ1IDE5Ni4xNCAyNzEuMzRDMTk3LjM1IDI3MS4wMCAxOTkuMjIgMjcwLjUwIDIwMC40MCAyNzAuMTFDMjAyLjUzIDI2OS40MCAyMDQuMzkgMjY4LjI2IDIwNS45NyAyNjYuNjdDMjA2LjU4IDI2Ni4wNSAyMDcuMzEgMjY1LjYwIDIwOC4wOSAyNjUuMjNDMjA4LjQ1IDI2NS4wNiAyMDguODEgMjY0Ljg3IDIwOS4xOSAyNjQuNzNDMjA5Ljc4IDI2NC41MyAyMDkuOTkgMjY0LjExIDIwOS45OSAyNjMuNTNDMjA5Ljk5IDI2MC41MyAyMTAuMDAgMjU3LjU1IDIwOS45OSAyNTQuNTYiLz48cGF0aCBkPSJNMjA4LjM0IDI3NC4yNUMyMDkuMTcgMjc0LjI1IDIwOS44NCAyNzQuOTIgMjA5Ljg0IDI3NS43NEMyMDkuODQgMjc2LjU3IDIwOS4xNyAyNzcuMjQgMjA4LjM0IDI3Ny4yNEwxOTYuMzMgMjc3LjI0QzE5NS41MCAyNzcuMjQgMTk0LjgzIDI3Ni41NyAxOTQuODMgMjc1Ljc0QzE5NC44MyAyNzQuOTIgMTk1LjUwIDI3NC4yNSAxOTYuMzMgMjc0LjI1TDIwOC4zNCAyNzQuMjUiLz48cGF0aCBkPSJNMjA2Ljk5IDI3Ny43OEMyMDcuODIgMjc3Ljc4IDIwOC40OSAyNzguNDUgMjA4LjQ5IDI3OS4yOEMyMDguNDkgMjgwLjEwIDIwNy44MiAyODAuNzcgMjA2Ljk5IDI4MC43N0wxOTcuNjggMjgwLjc3QzE5Ni44NSAyODAuNzcgMTk2LjE4IDI4MC4xMCAxOTYuMTggMjc5LjI4QzE5Ni4xOCAyNzguNDUgMTk2Ljg1IDI3Ny43OCAxOTcuNjggMjc3Ljc4TDIwNi45OSAyNzcuNzgiLz48cGF0aCBkPSJNMjA3LjA2IDI4Mi43OUMyMDcuMDYgMjgzLjY4IDIwNi4yNiAyODQuMDYgMjA1Ljg4IDI4NC4wNkMyMDUuMzkgMjg0LjA2IDIwNC45NSAyODQuMzMgMjA0LjcyIDI4NC43NkMyMDQuNDkgMjg1LjE4IDIwNC4xMCAyODUuNjEgMjAzLjM5IDI4NS42MUwyMDEuMjggMjg1LjYxQzIwMC41NiAyODUuNjEgMjAwLjE1IDI4NS4xNSAxOTkuOTIgMjg0Ljc0QzE5OS42OSAyODQuMzIgMTk5LjI1IDI4NC4wNiAxOTguNzcgMjg0LjA2TDE5OC43NiAyODQuMDZDMTk4LjAxIDI4NC4wNiAxOTcuNjEgMjgzLjQwIDE5Ny42MSAyODIuNjlDMTk3LjYxIDI4Mi4yMSAxOTcuNzYgMjgxLjk3IDE5OC4wMSAyODEuNzJDMTk4LjI2IDI4MS40NyAxOTguNjAgMjgxLjMyIDE5OC45OCAyODEuMzJMMjA1LjY5IDI4MS4zMkMyMDYuNDQgMjgxLjMyIDIwNy4wNiAyODEuODcgMjA3LjA2IDI4Mi43OUwyMDcuMDYgMjgyLjc5Ii8+PC9zdmc+\",\"mobile\":\"data:image/png;base64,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\",\"mob\":\"data:image/png;base64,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\",\"seguros\":\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjE0Ny4zMCAyMjAuNDYgMjY5LjI1IDkxLjk5IiBmaWxsPSIjZmZmZmZmIj48cGF0aCBkPSJNMzA3LjM5IDMwMS44OUwzMDkuMjQgMjk5LjI1QzMxMC43NiAzMDAuNDggMzEyLjg4IDMwMS4yMCAzMTUuMDUgMzAxLjIwQzMxNy40MyAzMDEuMjAgMzE4Ljk1IDMwMC4zMCAzMTguOTUgMjk4Ljg3QzMxOC45NSAyOTcuNTEgMzE3LjY5IDI5Ni43OSAzMTQuODYgMjk2LjQ2QzMwOS45NiAyOTUuODcgMzA3LjgzIDI5NC4yMyAzMDcuODMgMjkxLjAyQzMwNy44MyAyODcuODIgMzEwLjc2IDI4NS42OSAzMTQuOTkgMjg1LjY5QzMxNy40MyAyODUuNjkgMzE5Ljg2IDI4Ni40OCAzMjEuNzEgMjg3Ljg0TDMxOS45NyAyOTAuMzVDMzE4LjUzIDI4OS4zMCAzMTYuNzggMjg4Ljc0IDMxNS4wOSAyODguNzRDMzEyLjg2IDI4OC43NCAzMTEuMzIgMjg5LjY2IDMxMS4zMiAyOTAuOTdDMzExLjMyIDI5Mi4yOCAzMTIuNDcgMjkyLjk3IDMxNS4yNyAyOTMuMzNDMzIwLjI2IDI5NC4wMCAzMjIuNDkgMjk1LjY5IDMyMi40OSAyOTguODJDMzIyLjQ5IDMwMi4xOCAzMTkuNTEgMzA0LjQxIDMxNS4wNCAzMDQuNDFDMzEyLjI1IDMwNC40MSAzMDkuNDIgMzAzLjUxIDMwNy4zOSAzMDEuODlMMzA3LjM5IDMwMS44OSIvPjxwYXRoIGQ9Ik0zMzcuNDMgMjk4LjgxTDMyNy42NSAyOTguODFDMzI3Ljg4IDMwMC40MCAzMjkuMjYgMzAxLjQ2IDMzMS4zMiAzMDEuNDZDMzMyLjY4IDMwMS40NiAzMzQuMDQgMzAwLjk5IDMzNC44NiAzMDAuMjVMMzM2Ljc2IDMwMi4yMEMzMzUuNDMgMzAzLjU2IDMzMy40MCAzMDQuMzUgMzMxLjE5IDMwNC4zNUMzMjYuOTAgMzA0LjM1IDMyNC4xOCAzMDEuNzYgMzI0LjE4IDI5Ny43MUMzMjQuMTggMjkzLjY2IDMyNi44OCAyOTEuMDkgMzMwLjg2IDI5MS4wOUMzMzUuNDUgMjkxLjA5IDMzNy45OSAyOTQuMTIgMzM3LjQyIDI5OC44MUwzMzcuNDMgMjk4LjgxTTMyNy43MCAyOTYuNTZMMzM0LjIyIDI5Ni41NkMzMzQuMDkgMjk0LjkyIDMzMi44NiAyOTMuODkgMzMwLjk2IDI5My44OUMzMjkuMTYgMjkzLjg5IDMyNy45NSAyOTQuODcgMzI3LjcwIDI5Ni41NiIvPjxwYXRoIGQ9Ik0zNDkuOTggMzAyLjE1QzM1MS44MyAzMDIuOTIgMzUyLjg4IDMwNC4zMyAzNTIuODggMzA2LjE3QzM1Mi44OCAzMDkuMzggMzUwLjE4IDMxMS40NiAzNDYuMDMgMzExLjQ2QzM0MS44NyAzMTEuNDYgMzM5LjA1IDMwOS4xMCAzMzkuMjcgMzA1LjY0TDM0Mi41OSAzMDUuNjRDMzQyLjUzIDMwNy40MCAzNDMuODQgMzA4LjUxIDM0Ni4wMyAzMDguNTFDMzQ4LjA1IDMwOC41MSAzNDkuNDEgMzA3LjUzIDM0OS40MSAzMDYuMTBDMzQ5LjQxIDMwNC42NiAzNDguMTggMzAzLjc5IDM0Ni4wNyAzMDMuNzlDMzQxLjg0IDMwMy43OSAzMzkuMTUgMzAxLjMwIDMzOS4xNSAyOTcuNDNDMzM5LjE1IDI5My41NiAzNDEuOTkgMjkxLjA0IDM0Ni4wMCAyOTEuMDRDMzQ3LjE4IDI5MS4wNCAzNDguMjkgMjkxLjMwIDM0OS4xOSAyOTEuNzlMMzUwLjc0IDI4OS44NkwzNTMuMjEgMjkxLjcxTDM1MS40OSAyOTMuNzRDMzUyLjQ3IDI5NC44NiAzNTIuODcgMjk1Ljk5IDM1Mi44NyAyOTcuNDNDMzUyLjg3IDI5OS41MSAzNTEuODUgMzAxLjE3IDM0OS45OCAzMDIuMTVMMzQ5Ljk4IDMwMi4xNU0zNDkuNTIgMjk3LjQzQzM0OS41MiAyOTUuMzggMzQ4LjEzIDI5NC4wMiAzNDYuMDMgMjk0LjAyQzM0My45MiAyOTQuMDIgMzQyLjU0IDI5NS4zOCAzNDIuNTQgMjk3LjQzQzM0Mi41NCAyOTkuNDggMzQzLjk0IDMwMC44MiAzNDYuMDMgMzAwLjgyQzM0OC4xMSAzMDAuODIgMzQ5LjUyIDI5OS40MyAzNDkuNTIgMjk3LjQzIi8+PHBhdGggZD0iTTM2OC4wMCAyOTEuMzVMMzY4LjAwIDMwNC4wMkwzNjUuMDUgMzA0LjAyTDM2NC44MiAzMDIuNTZDMzYzLjgyIDMwMy42NiAzNjIuMzUgMzA0LjI4IDM2MC42OCAzMDQuMjhDMzU3LjUzIDMwNC4yOCAzNTUuNDUgMzAyLjAyIDM1NS40NSAyOTguNDNMMzU1LjQ1IDI5MS4zNUwzNTguODcgMjkxLjM1TDM1OC44NyAyOTguMjNDMzU4Ljg3IDMwMC4xNyAzNTkuOTIgMzAxLjMwIDM2MS41NiAzMDEuMzBDMzYzLjM4IDMwMS4zMCAzNjQuNTkgMjk5Ljk0IDM2NC41OSAyOTcuOTlMMzY0LjU5IDI5MS4zNUwzNjguMDAgMjkxLjM1Ii8+PHBhdGggZD0iTTM4MS4zMiAyOTIuMjVMMzc5LjgzIDI5NC44OUMzNzkuMTEgMjk0LjQwIDM3OC41MCAyOTQuMjIgMzc3Ljc4IDI5NC4yMkMzNzUuOTEgMjk0LjIyIDM3NC43MCAyOTUuNTMgMzc0LjcwIDI5Ny44NEwzNzQuNzAgMzA0LjAyTDM3MS4yOSAzMDQuMDJMMzcxLjI5IDI5MS4zNUwzNzQuMjQgMjkxLjM1TDM3NC41MiAyOTIuOTRDMzc1LjQ5IDI5MS42MyAzNzYuNzAgMjkxLjEwIDM3OC4wOSAyOTEuMTBDMzc5LjI3IDI5MS4xMCAzODAuNTAgMjkxLjQ4IDM4MS4zMiAyOTIuMjVMMzgxLjMyIDI5Mi4yNSIvPjxwYXRoIGQ9Ik0zODEuNzkgMjk3LjY5QzM4MS43OSAyOTMuODEgMzg0LjQ2IDI5MS4wNyAzODguNjQgMjkxLjA3QzM5Mi44MyAyOTEuMDcgMzk1LjQ5IDI5My44MSAzOTUuNDkgMjk3LjY5QzM5NS40OSAzMDEuNTYgMzkyLjgzIDMwNC4zMCAzODguNjQgMzA0LjMwQzM4NC40NiAzMDQuMzAgMzgxLjc5IDMwMS41NiAzODEuNzkgMjk3LjY5TTM5Mi4xMSAyOTcuNjlDMzkyLjExIDI5NS42NiAzOTAuNzQgMjk0LjA1IDM4OC42NCAyOTQuMDVDMzg2LjU0IDI5NC4wNSAzODUuMTcgMjk1LjY2IDM4NS4xNyAyOTcuNjlDMzg1LjE3IDI5OS43MSAzODYuNTQgMzAxLjMzIDM4OC42NCAzMDEuMzNDMzkwLjc0IDMwMS4zMyAzOTIuMTEgMjk5LjcxIDM5Mi4xMSAyOTcuNjkiLz48cGF0aCBkPSJNMzk2Ljk2IDMwMi41NkwzOTguMzcgMzAwLjE1QzM5OS41NSAzMDAuOTcgNDAxLjI3IDMwMS40NiA0MDIuODkgMzAxLjQ2QzQwNC4yNCAzMDEuNDYgNDA1LjA0IDMwMS4wMiA0MDUuMDQgMzAwLjI4QzQwNS4wNCAyOTkuNTMgNDA0LjM1IDI5OS4xNSA0MDIuNjEgMjk4Ljk5QzM5OS4zNSAyOTguNzQgMzk3LjQwIDI5Ny4zMCAzOTcuNDAgMjk1LjAyQzM5Ny40MCAyOTIuNzQgMzk5LjYxIDI5MS4wMiA0MDIuOTkgMjkxLjAyQzQwNC45NyAyOTEuMDIgNDA2Ljc0IDI5MS41NiA0MDguMDggMjkyLjQ2TDQwNi42OSAyOTQuODJDNDA1LjYzIDI5NC4xNSA0MDQuNDYgMjkzLjg0IDQwMy4xNSAyOTMuODRDNDAxLjU2IDI5My44NCA0MDAuNzQgMjk0LjI1IDQwMC43NCAyOTUuMDJDNDAwLjc0IDI5NS43MSA0MDEuMzggMjk2LjA3IDQwMi45NCAyOTYuMjNDNDA2LjYxIDI5Ni41OSA0MDguNDEgMjk3Ljg0IDQwOC40MSAzMDAuMjhDNDA4LjQxIDMwMi43MiA0MDYuMjMgMzA0LjM2IDQwMi43MyAzMDQuMzZDNDAwLjUyIDMwNC4zNiAzOTguNTcgMzAzLjcyIDM5Ni45NiAzMDIuNTZMMzk2Ljk2IDMwMi41NiIvPjxwYXRoIGQ9Ik00MTAuMjMgMzAyLjMzQzQxMC4yMyAzMDEuMjAgNDExLjA4IDMwMC4zOCA0MTIuMjMgMzAwLjM4QzQxMy4zOSAzMDAuMzggNDE0LjI2IDMwMS4yMCA0MTQuMjYgMzAyLjMzQzQxNC4yNiAzMDMuNDYgNDEzLjQxIDMwNC4yNSA0MTIuMjMgMzA0LjI1QzQxMS4wNiAzMDQuMjUgNDEwLjIzIDMwMy40NiA0MTAuMjMgMzAyLjMzIi8+PHBhdGggZD0iTTQxNS41NSAyODEuMzdMNDAzLjYzIDI4MS4zN0M0MDMuNjIgMjcxLjg3IDQwMy42MyAyNjIuMTkgNDAzLjU5IDI1Mi42OEM0MDMuNTcgMjQ2LjkyIDM5OS4wMyAyNDIuMzUgMzkzLjM2IDI0Mi4zMEMzODcuNzIgMjQyLjI0IDM4My4wOSAyNDYuODMgMzgzLjA4IDI1Mi41N0MzODIuOTkgMjYyLjE4IDM4My4xOSAyNzEuNzYgMzgyLjk5IDI4MS4zN0wzNzEuNDUgMjgxLjM3QzM3MS4xNCAyNzEuODQgMzcxLjM4IDI2NC4yNiAzNzEuMzQgMjU0LjcyQzM3MS4zMSAyMzguOTMgMzgwLjU5IDIzMC41MiAzOTMuNDIgMjMwLjUzQzQwNi4xMiAyMzAuNTMgNDE1LjU1IDIzOC44MiA0MTUuNTUgMjU0LjUwQzQxNS41NSAyNTQuNTAgNDE1LjQ1IDI3Ny4yMiA0MTUuNTUgMjgxLjM3Ii8+PHBhdGggZD0iTTI2OS4wNCAyNjEuMjFDMjcxLjQ3IDI3Mi45NyAyODguMjIgMjczLjUwIDI5NC4zMCAyNjQuMTZDMjk1LjMyIDI2Mi41MyAyOTUuMzcgMjYyLjUzIDI5Ny4xNCAyNjIuMzNDMzAwLjY5IDI2MS44OCAzMDcuNDYgMjYwLjk0IDMwNy40NiAyNjAuOTRDMzA1LjI0IDI3MS45MCAyOTYuMjcgMjgwLjE2IDI4NS4wNCAyODEuMzNDMjYwLjg1IDI4My44NCAyNDcuNjIgMjU4Ljc2IDI2MS4xOSAyMzkuMDVDMjczLjg1IDIyMS40NiAzMDEuMDMgMjI3LjEyIDMwNy4wMSAyNDguMDJDMzA3LjY0IDI1MC4yNSAzMDcuOTMgMjUyLjY4IDMwOC4wOSAyNTUuMDhDMjk0LjgzIDI1Ny4xNiAyODIuMjQgMjU5LjE0IDI2OS4wNCAyNjEuMjJMMjY5LjA0IDI2MS4yMU0yOTQuMjYgMjQ3LjkwQzI4OS41OCAyMzUuMTIgMjY4LjUzIDIzNy44MSAyNjguMDcgMjUyLjAxQzI3Ni45NiAyNTAuNjEgMjg1LjU2IDI0OS4yNyAyOTQuMjYgMjQ3LjkwIi8+PHBhdGggZD0iTTMyNi42OSAyNjEuMjFDMzI5LjEyIDI3Mi45NyAzNDUuODcgMjczLjUwIDM1MS45NCAyNjQuMTZDMzUyLjk2IDI2Mi41MyAzNTMuMDIgMjYyLjUzIDM1NC43OSAyNjIuMzNDMzU4LjM0IDI2MS44OCAzNjUuMTEgMjYwLjk0IDM2NS4xMSAyNjAuOTRDMzYyLjg5IDI3MS45MCAzNTMuOTAgMjgwLjE2IDM0Mi42OSAyODEuMzNDMzE4LjQ5IDI4My44NCAzMDUuMjYgMjU4Ljc2IDMxOC44MiAyMzkuMDVDMzMxLjQ5IDIyMS40NiAzNTguNjggMjI3LjEyIDM2NC42NiAyNDguMDJDMzY1LjI5IDI1MC4yNSAzNjUuNTggMjUyLjY4IDM2NS43MyAyNTUuMDhDMzUyLjQ3IDI1Ny4xNiAzMzkuODggMjU5LjE0IDMyNi42OSAyNjEuMjJMMzI2LjY5IDI2MS4yMU0zNTEuOTEgMjQ3LjkwQzM0Ny4yMyAyMzUuMTIgMzI2LjE3IDIzNy44MSAzMjUuNzEgMjUyLjAxQzMzNC42MCAyNTAuNjEgMzQzLjIwIDI0OS4yNyAzNTEuOTEgMjQ3LjkwIi8+PHBhdGggZD0iTTI1My40MSAyMzEuMTJMMjUzLjQxIDI0Mi4wM0MyNTMuNDEgMjQyLjAzIDI1Mi4xNyAyNDIuMTYgMjUxLjU0IDI0Mi4yOEMyNDkuNDggMjQyLjY3IDI0Ny40OCAyNDMuMTkgMjQ1LjY5IDI0NC4zNUMyNDMuMzQgMjQ1Ljg4IDI0Mi4xNyAyNDguMTQgMjQxLjg1IDI1MC44MkMyNDEuNjMgMjUyLjYzIDI0MS42MSAyNTQuNDYgMjQxLjU5IDI1Ni4yOUMyNDEuNTEgMjY0LjEwIDI0MS4zOSAyODEuMjUgMjQxLjM5IDI4MS4yNUwyMjkuOTUgMjgxLjI1QzIyOS45NSAyODEuMjUgMjI5Ljk0IDI2My40NSAyMzAuMDIgMjU1LjEyQzIzMC4wOSAyNDguNDMgMjMxLjIwIDI0Mi40NiAyMzUuOTAgMjM3LjU5QzIzOS42OCAyMzMuNjcgMjQ1LjQ1IDIzMS44MSAyNTAuODAgMjMxLjMwQzI1MS42MiAyMzEuMjIgMjUyLjQ1IDIzMS4xOSAyNTMuNDEgMjMxLjEyTDI1My40MSAyMzEuMTIiLz48cGF0aCBkPSJNMTQ5LjkzIDI0OC4yN2gxMS4wM3YzMi45OWgtMTEuMDNaIi8+PHBhdGggZD0iTTE2Mi41OSAyMzYuMDBDMTYyLjU5IDIzOS45NCAxNTkuMzkgMjQzLjE0IDE1NS40NCAyNDMuMTRDMTUxLjUwIDI0My4xNCAxNDguMzAgMjM5Ljk0IDE0OC4zMCAyMzYuMDBDMTQ4LjMwIDIzMi4wNiAxNTEuNTAgMjI4Ljg2IDE1NS40NCAyMjguODZDMTU5LjM5IDIyOC44NiAxNjIuNTkgMjMyLjA2IDE2Mi41OSAyMzYuMDAiLz48cGF0aCBkPSJNMjIwLjIyIDIzOS42MEMyMTcuNjggMjQxLjk0IDIxNC40NCAyNDQuODUgMjExLjkxIDI0Ny4xOEMyMDkuMTIgMjQ0LjQzIDIwNS43OSAyNDIuMzcgMjAxLjg3IDI0MS43NEMxOTMuNzggMjQwLjEwIDE4NC42MiAyNDUuMDEgMTgzLjExIDI1My40NkMxODIuNTMgMjU2LjIzIDE4Mi45MiAyNTkuMTAgMTgzLjQ2IDI2MS44NUMxODMuNjcgMjYyLjk1IDE4My40OSAyNjMuOTEgMTgyLjcyIDI2NC43OEMxODIuMTggMjY1LjQxIDE4MS43NCAyNjYuMTMgMTgxLjI0IDI2Ni44MkMxNzguNDYgMjY0LjQ4IDE3NS43MSAyNjMuNjkgMTcyLjMyIDI2Mi42NkMxNzEuNDggMjYyLjQzIDE3MS4wNiAyNjEuODYgMTcwLjk2IDI2MS4wMUMxNzAuNzMgMjU5LjA0IDE3MC42NSAyNTcuMDcgMTcwLjc3IDI1NS4wOUMxNzEuMzEgMjQ1LjE0IDE3Ny41MiAyMzUuMjYgMTg3LjA0IDIzMS42NEMxOTUuMTYgMjI4LjU1IDIwNi45NSAyMjkuMTYgMjE0LjQzIDIzNC41NUMyMTYuODcgMjM2LjMwIDIxOC41NyAyMzcuODMgMjIwLjIyIDIzOS42MCIvPjxwYXRoIGQ9Ik0yMDMuODYgMjUzLjUwQzIwNC4yNCAyNTUuMjYgMjA0LjU2IDI1Ni45NSAyMDQuODUgMjU4LjcxQzIwNi4wMSAyNjUuNTQgMjAyLjg3IDI3Mi43NiAxOTYuNzggMjc2LjE5QzE5Mi40NiAyNzguNjkgMTg3LjQ1IDI3OS40OSAxODIuNzYgMjgxLjA3QzE4My43NiAyNzQuMjcgMTg4LjQ4IDI2OS4xMSAxOTMuODEgMjY1LjEzQzE4OC4yOCAyNjcuNDAgMTg0LjAxIDI3Mi4wNiAxODIuMTggMjc3Ljc2QzE3OS44MyAyNzQuNjYgMTc4LjM2IDI3MC41NyAxNzQuNTggMjY4LjkwQzE3Ny43OCAyNzEuNTIgMTc5LjkwIDI3NS4wNSAxODAuOTYgMjc5LjAzQzE3MS43OCAyODAuMTYgMTYzLjQwIDI3MC43NyAxNjYuNzQgMjYxLjgyQzE2OC4xMiAyNjIuODEgMTY5LjU4IDI2My41OSAxNzEuMjIgMjY0LjA2QzE3NC42MiAyNjUuMjIgMTc4LjUzIDI2Ni4wNyAxODAuODggMjY5LjAzQzE4MS4yMCAyNjkuNDYgMTgxLjQzIDI2OS45MyAxODEuNzUgMjcwLjM3QzE4My4zOSAyNjQuNjggMTg3LjcxIDI2MS42NyAxOTIuODEgMjU5LjI5QzE5Ni41MCAyNTcuMzUgMjAwLjE3IDI1NS40MiAyMDMuODYgMjUzLjUwTDIwMy44NiAyNTMuNTAiLz48cGF0aCBkPSJNMjA3LjcwIDI1Ni41M0wyMTguNDggMjU2LjUzQzIxOC40OCAyNTYuNTMgMjE4LjQ4IDI2OS40MyAyMTguNTcgMjc1LjM4QzIxOC42MCAyNzYuNDYgMjE4LjE3IDI3Ny4yMCAyMTcuMjggMjc3Ljc4QzIxMy45MiAyNzkuOTggMjEwLjI2IDI4MS40NiAyMDYuMzQgMjgyLjM0QzIwMC4yOCAyODMuNzAgMTkxLjQ5IDI4Mi45NSAxODcuMjYgMjgxLjMyQzE4OS4wMyAyODAuODIgMTkxLjc5IDI4MC4wNyAxOTMuNTUgMjc5LjQ5QzE5Ni42OCAyNzguNDYgMTk5LjQzIDI3Ni43NyAyMDEuNzUgMjc0LjQyQzIwMi42NiAyNzMuNTEgMjAzLjczIDI3Mi44NCAyMDQuODkgMjcyLjI5QzIwNS40MiAyNzIuMDQgMjA1Ljk1IDI3MS43NiAyMDYuNTEgMjcxLjU2QzIwNy4zOCAyNzEuMjYgMjA3LjcwIDI3MC42NSAyMDcuNjkgMjY5Ljc4QzIwNy42OSAyNjUuMzYgMjA3LjcwIDI2MC45NSAyMDcuNzAgMjU2LjUzIi8+PHBhdGggZD0iTTIwNS4yNiAyODUuNjFDMjA2LjQ4IDI4NS42MSAyMDcuNDcgMjg2LjYwIDIwNy40NyAyODcuODJDMjA3LjQ3IDI4OS4wNCAyMDYuNDggMjkwLjAyIDIwNS4yNiAyOTAuMDJMMTg3LjUzIDI5MC4wMkMxODYuMzEgMjkwLjAyIDE4NS4zMiAyODkuMDQgMTg1LjMyIDI4Ny44MkMxODUuMzIgMjg2LjYwIDE4Ni4zMSAyODUuNjEgMTg3LjUzIDI4NS42MUwyMDUuMjYgMjg1LjYxIi8+PHBhdGggZD0iTTIwMy4yNyAyOTAuODNDMjA0LjQ5IDI5MC44MyAyMDUuNDcgMjkxLjgyIDIwNS40NyAyOTMuMDRDMjA1LjQ3IDI5NC4yNSAyMDQuNDkgMjk1LjI0IDIwMy4yNyAyOTUuMjRMMTg5LjUyIDI5NS4yNEMxODguMzAgMjk1LjI0IDE4Ny4zMSAyOTQuMjUgMTg3LjMxIDI5My4wNEMxODcuMzEgMjkxLjgyIDE4OC4zMCAyOTAuODMgMTg5LjUyIDI5MC44M0wyMDMuMjcgMjkwLjgzIi8+PHBhdGggZD0iTTIwMy4zNyAyOTguMjJDMjAzLjM3IDI5OS41NCAyMDIuMTggMzAwLjA5IDIwMS42MyAzMDAuMDlDMjAwLjkxIDMwMC4wOSAyMDAuMjUgMzAwLjQ5IDE5OS45MiAzMDEuMTNDMTk5LjU4IDMwMS43NiAxOTkuMDAgMzAyLjM4IDE5Ny45NiAzMDIuMzhMMTk0LjgzIDMwMi4zOEMxOTMuNzcgMzAyLjM4IDE5My4xNyAzMDEuNzEgMTkyLjgzIDMwMS4xMEMxOTIuNTAgMzAwLjQ4IDE5MS44NCAzMDAuMDkgMTkxLjE0IDMwMC4wOUwxOTEuMTIgMzAwLjA5QzE5MC4wMiAzMDAuMDkgMTg5LjQyIDI5OS4xMiAxODkuNDIgMjk4LjA3QzE4OS40MiAyOTcuMzcgMTg5LjY1IDI5Ny4wMSAxOTAuMDEgMjk2LjY0QzE5MC4zOCAyOTYuMjcgMTkwLjg5IDI5Ni4wNSAxOTEuNDQgMjk2LjA1TDIwMS4zNSAyOTYuMDVDMjAyLjQ2IDI5Ni4wNSAyMDMuMzcgMjk2Ljg2IDIwMy4zNyAyOTguMjJMMjAzLjM3IDI5OC4yMiIvPjwvc3ZnPg==\"}");function Eh(i){let t=Rs.findIndex(([a])=>i<=a);if(t<=0)return t===0?0:Rs.at(-1)[1];let[e,n]=Rs[t-1],[s,r]=Rs[t];return ui(n,r,(i-e)/(s-e))}function barra(t){let W=ll.clientWidth;if(!W)return 0;if(barra.k!==W||!barra.v){barra.k=W;barra.v=Array.from(ll.children).map(b=>[b.offsetLeft,b.offsetWidth]).concat([[W,0]])}let i=Math.min(6,Math.round(t)),d=t-i,[x,w]=barra.v[i],n=barra.v[i+1][0];return i===6?(d<0?ui(x,n,(d+.5)*2):n):d<0?ui(x,x+w,(d+.5)*2):ui(x+w,n,d*2)}function Ua(i){if(ge.readyState<2)return;let t=qn(Ee/6)*6,e=Math.round(t),n=vh!==e||di;vh=e;let[s,r,a,o]=ws[e];n&&(ol.dataset.line=s,cn("img").src=dg[s],cn("img").alt="iGreen "+r,cn("h2").innerHTML=a,cn("p").textContent=o,Gi.troca?.(e,ol),Array.from(ll.children).forEach((h,m)=>(h.setAttribute("aria-current",m===e?"step":"false"),h.className=m<e?"ja":"")));let l=t-e,c=t>3&&t<4?1-hi((Math.abs(l)-.215)/.19):1-hi((Math.abs(l)-.24)/.243);ol.style.setProperty("--a",(c*Gi.fx.ui).toFixed(4)),ll.style.opacity=Gi.fx.ui,ll.style.pointerEvents=Gi.fx.ui<.5?"none":"",ol.style.transform="translateY("+-l*42+"px)",ll.style.setProperty("--p",barra(t).toFixed(1)+"px"),Ah(t,0,i,n),di=!1,La=Ee}
/* slide: cada cena entra correndo, desacelera e para num quadro fixo; ao sair, o filme retoma dali e segue pelo corte ate a cena seguinte.
   A pagina so diz em que ponto da passagem esta (Ee); quem conta o tempo do filme e o proprio video, tocando de verdade. */
var cen=-2,ate=null,pE=0,sen=1,nega=!1;
function fica(t){ate=null;ge.pause();Math.abs(ge.currentTime-t)>.034&&(pt=ge.currentTime,ge.currentTime=t)}
function toca(n,a){let f=n>6?FT.fim-.05:FT.s[n];if(nega||Na.matches)return fica(f);a!=null&&(pt=ge.currentTime,ge.currentTime=a+.002);ate=f;let q=ge.play();q&&q.catch(e=>{e.name==="NotAllowedError"&&(nega=!0,fica(f))})}
function roda(){if(Gi.quieto)return;let p=Ee;Math.abs(p-pE)>1e-4&&(sen=p>pE?1:-1);pE=p;let n=p<=-.119?-1:Math.min(6,Math.floor(p+.5)),t=ge.currentTime;
if(Na.matches)return cen=n,fica(n<0?FT.s[0]:FT.s[n]);
if(n!==cen){let d=cen;cen=n;if(n<0)fica(0);else if(sen<0&&d>n)fica(FT.s[n]);else if(ate!=null&&d===n-1&&t>FT.c[n]-.4&&t<FT.c[n]+.5)ate=FT.s[n];else toca(n,FT.c[n]);return}
if(n<0)return;
if(sen>0&&p>n+(n>5?.01:.235)){let f=n>5?FT.fim-.05:FT.s[n+1];(ate==null?t<f-.1:ate<f)&&toca(n+1)}
else if(sen<0&&(n>5?p<6.99:p<n+.22)&&t>FT.s[n]+.12)fica(FT.s[n])}
function vigia(){if(ate==null)return;RV||(vt=ge.currentTime,di=!0);if(ge.currentTime>=ate-.012){let t=ate;ate=null;ge.pause();Math.abs(ge.currentTime-t)>.05&&(ge.currentTime=t)}else ge.paused&&!ge.seeking&&!document.hidden&&ge.play().catch(()=>{})}
Gi.parte=n=>{fl||ge.readyState<2||cen!==n-1||(ate==null?toca(n):ate=Math.max(ate,FT.s[n]))};Gi.filme=()=>({t:ge.currentTime,ate,cen,p:Ee,para:ge.paused,FT});
function Hi(){if(ge.readyState<2)return;fl||roda();(La<0||di||Math.abs(Ee-La)>15e-5)&&Ua(La<0)}ge.addEventListener("loadeddata",()=>{Ua(!0),Hi()});ge.addEventListener("seeked",()=>{RV||(vt=ge.seeking?pt:ge.currentTime);Ua(!0),fl||Hi()});Gi.prepare=async i=>{fl=!0,Ee=i,ge.readyState<2&&await new Promise(e=>ge.addEventListener("loadeddata",e,{once:!0}));let t=Math.min(ge.duration-.025,Eh(i)+.003);(ge.seeking||Math.abs(ge.currentTime-t)>.001)&&await new Promise(e=>{ge.addEventListener("seeked",e,{once:!0}),ge.currentTime=t}),Ua(!0)};Gi.progress=i=>{Ee=Math.max(-.12,Math.min(7,i)),Hi()};Gi.look=o=>{let c=!1;for(let k in o)Gi.fx[k]!==o[k]&&(Gi.fx[k]=o[k],c=!0);if(c){di=!0;Gi.style.setProperty("--vg",Gi.fx.ex>2.5?1:Gi.fx.ui);Gi.style.setProperty("--bg",Gi.fx.ex&&Gi.fx.ex<3?"transparent":"")}};Gi.canvas=Sh;Gi.redraw=()=>{di=!0;Hi()};addEventListener("resize",()=>{dl(),Hi()});document.fonts.ready.then(()=>{barra.v=null,di=!0,Hi()});addEventListener("pointermove",i=>{i.pointerType==="mouse"&&!Na.matches&&(hl=i.clientX/innerWidth-.5,ul=i.clientY/innerHeight-.5)});var yh=()=>document.documentElement.scrollHeight-innerHeight;function Fa(){ki=!1,Vi=null,cn("#play").textContent="Assistir\u3000\u25B6"}ws.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i[1],ll.append(e),e.onclick=()=>{Fa(),Da?Vi=[performance.now(),Ee,t]:Gi.navigate(t)}});cn("#play").onclick=()=>{if(ki)return Fa();Ee>5.995&&(Ee=0),Vi=null,ki=!0,Th=performance.now()-Math.min(Ee,5)*6e3-Math.max(0,Ee-5)*9e3,cn("#play").textContent="Pausar\u3000\u2161"};if(Da){history.scrollRestoration="manual",scrollTo(0,0);for(let i of["wheel","touchstart","keydown"])addEventListener(i,Fa,{passive:!0})}function wh(i){if(fl)return;vigia();let t=Math.min(60,i-xh);if(xh=i,Da)if(ki||Vi){if(ki){let e=Math.max(0,i-Th);Ee=Math.min(5,e/6e3)+qn((e-3e4)/9e3)}else{let[e,n,s]=Vi,r=qn((i-e)/(500+530*Math.abs(n-s)));Ee=ui(n,s,Na.matches?1:hi(r)),r===1&&(Vi=null)}scrollTo(0,Math.round(yh()*Ee/6)),ki&&Ee>=6&&Fa()}else _h=qn(scrollY/yh())*6,Ee=ui(Ee,_h,Na.matches?1:1-Math.exp(-t*.008));Math.abs(Ia-hl)+Math.abs(Pa-ul)>.002&&(Ia=ui(Ia,hl,.105),Pa=ui(Pa,ul,.105),di=!0),(Da||di&&Gi.style.display!=="none")&&Hi(),requestAnimationFrame(wh)}requestAnimationFrame(wh);})();
