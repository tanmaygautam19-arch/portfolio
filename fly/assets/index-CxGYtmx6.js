(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var En=1e3,fc=1001,Cc=1002,yl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,A=1033,te=33776,j=33777,M=33778,ne=33779,re=35840,ie=35841,N=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,F=`srgb-linear`,ht=`linear`,I=`srgb`,L=7680,gt=35044,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in yt||(yt[t]=!0,R(...e))}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=Math.PI/180,en=180/Math.PI;function tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function nn(e,t,n){return(1-n)*e+n*t}function rn(e){return 2**Math.floor(Math.log2(e))}function an(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},H=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return on.copy(this).projectOnVector(e),this.sub(on)}reflect(e){return this.sub(on.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},on=new U,sn=new H,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(cn.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(cn.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cn=new W,ln=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),un=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),dn=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fn(e.r),e.g=fn(e.g),e.b=fn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pn(e.r),e.g=pn(e.g),e.b=pn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:I,toXYZ:ln,fromXYZ:un,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function fn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mn,hn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=vt(`canvas`)),mn.width=e.width,mn.height=e.height;let t=mn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fn(t[e]/255)*255):t[e]=fn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gn=0,_n=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vn(r[t].image)):e.push(vn(r[t]))}else e=vn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var yn=0,bn=new U,xn=class e extends wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=fc,i=fc,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=tn(),this.name=``,this.source=new _n(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bn).x}get height(){return this.source.getSize(bn).y}get depth(){return this.source.getSize(bn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case En:e.x-=Math.floor(e.x);break;case fc:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case En:e.y-=Math.floor(e.y);break;case fc:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null,xn.DEFAULT_MAPPING=300,xn.DEFAULT_ANISOTROPY=1;var Sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cn=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sn(0,0,e,t),this.scissorTest=!1,this.viewport=new Sn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _n(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wn=class extends Cn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tn=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yl,this.minFilter=yl,this.wrapR=fc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends xn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yl,this.minFilter=yl,this.wrapR=fc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/er.setFromMatrixColumn(e,0).length(),i=1/er.setFromMatrixColumn(e,1).length(),a=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nr,e,rr)}lookAt(e,t,n){let r=this.elements;return or.subVectors(e,t),or.lengthSq()===0&&(or.z=1),or.normalize(),ir.crossVectors(n,or),ir.lengthSq()===0&&(Math.abs(n.z)===1?or.x+=1e-4:or.z+=1e-4,or.normalize(),ir.crossVectors(n,or)),ir.normalize(),ar.crossVectors(or,ir),r[0]=ir.x,r[4]=ar.x,r[8]=or.x,r[1]=ir.y,r[5]=ar.y,r[9]=or.y,r[2]=ir.z,r[6]=ar.z,r[10]=or.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*ee+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*ee+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*ee+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=er.set(r[0],r[1],r[2]).length(),o=er.set(r[4],r[5],r[6]).length(),s=er.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tr.copy(this);let c=1/a,l=1/o,u=1/s;return tr.elements[0]*=c,tr.elements[1]*=c,tr.elements[2]*=c,tr.elements[4]*=l,tr.elements[5]*=l,tr.elements[6]*=l,tr.elements[8]*=u,tr.elements[9]*=u,tr.elements[10]*=u,t.setFromRotationMatrix(tr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new U,tr=new G,nr=new U(0,0,0),rr=new U(1,1,1),ir=new U,ar=new U,or=new U,sr=new G,cr=new H,lr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cr.setFromEuler(this),this.setFromQuaternion(cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lr.DEFAULT_ORDER=`XYZ`;var ur=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},dr=0,fr=new U,pr=new H,mr=new G,hr=new U,gr=new U,_r=new U,vr=new H,yr=new U(1,0,0),br=new U(0,1,0),xr=new U(0,0,1),Sr={type:`added`},Cr={type:`removed`},wr={type:`childadded`,child:null},Tr={type:`childremoved`,child:null},Er=!0,ei=!0,ti=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new lr,r=new H,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=Er,this.matrixWorldAutoUpdate=ei,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(yr,e)}rotateY(e){return this.rotateOnAxis(br,e)}rotateZ(e){return this.rotateOnAxis(xr,e)}translateOnAxis(e,t){return fr.copy(e).applyQuaternion(this.quaternion),this.position.add(fr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yr,e)}translateY(e){return this.translateOnAxis(br,e)}translateZ(e){return this.translateOnAxis(xr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(gr,hr,this.up):mr.lookAt(hr,gr,this.up),this.quaternion.setFromRotationMatrix(mr),r&&(mr.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(mr),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cr),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sr),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,_r),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,vr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Er}static set DEFAULT_MATRIX_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Er=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ei}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ei=e}};ti.DEFAULT_UP=new U(0,1,0);var ni=class extends ti{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ri={type:`move`},ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ri)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ai={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},oi={h:0,s:0,l:0},si={h:0,s:0,l:0};function ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dn.workingColorSpace){return this.r=e,this.g=t,this.b=n,dn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ci(i,r,e+1/3),this.g=ci(i,r,e),this.b=ci(i,r,e-1/3)}return dn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=ai[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fn(e.r),this.g=fn(e.g),this.b=fn(e.b),this}copyLinearToSRGB(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return dn.workingToColorSpace(li.copy(this),e),Math.round(B(li.r*255,0,255))*65536+Math.round(B(li.g*255,0,255))*256+Math.round(B(li.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dn.workingColorSpace){dn.workingToColorSpace(li.copy(this),t);let n=li.r,r=li.g,i=li.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=dn.workingColorSpace){return dn.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=mt){dn.workingToColorSpace(li.copy(this),e);let t=li.r,n=li.g,r=li.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(si),oi.s===0&&(oi.h=si.h),si.s===0&&(si.h=oi.h);let n=nn(oi.h,si.h,t),r=nn(oi.s,si.s,t),i=nn(oi.l,si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new K;K.NAMES=ai;var ui=class extends ti{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new U,fi=new U,pi=new U,mi=new U,hi=new U,gi=new U,_i=new U,vi=new U,yi=new U,bi=new U,xi=new Sn,Si=new Sn,Ci=new Sn,wi=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){di.subVectors(r,t),fi.subVectors(n,t),pi.subVectors(e,t);let a=di.dot(di),o=di.dot(fi),s=di.dot(pi),c=fi.dot(fi),l=fi.dot(pi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,mi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,mi.x),s.addScaledVector(a,mi.y),s.addScaledVector(o,mi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return xi.setScalar(0),Si.setScalar(0),Ci.setScalar(0),xi.fromBufferAttribute(e,t),Si.fromBufferAttribute(e,n),Ci.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xi,i.x),a.addScaledVector(Si,i.y),a.addScaledVector(Ci,i.z),a}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),fi.subVectors(e,t),di.cross(fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),di.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;hi.subVectors(r,n),gi.subVectors(i,n),vi.subVectors(e,n);let s=hi.dot(vi),c=gi.dot(vi);if(s<=0&&c<=0)return t.copy(n);yi.subVectors(e,r);let l=hi.dot(yi),u=gi.dot(yi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(hi,a);bi.subVectors(e,i);let f=hi.dot(bi),p=gi.dot(bi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(gi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return _i.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(_i,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(hi,a).addScaledVector(gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ea):ea.fromBufferAttribute(r,t),ea.applyMatrix4(e.matrixWorld),this.expandByPoint(ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ea),ea.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ca),la.subVectors(this.max,ca),na.subVectors(e.a,ca),ra.subVectors(e.b,ca),ia.subVectors(e.c,ca),!pa(fa,na,ra,ia,la)))return!1;aa.subVectors(ra,na),oa.subVectors(ia,ra),sa.subVectors(na,ia);let t=[0,-aa.z,aa.y,0,-oa.z,oa.y,0,-sa.z,sa.y,aa.z,0,-aa.x,oa.z,0,-oa.x,sa.z,0,-sa.x,-aa.y,aa.x,0,-oa.y,oa.x,0,-sa.y,sa.x,0];return pa(t,na,ra,ia,la)?(ua.crossVectors(aa,oa),t=[ua.x,ua.y,ua.z],pa(t,na,ra,ia,la)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new U,new U,new U,new U,new U,new U,new U,new U],ea=new U,ta=new Ti,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U,da=new U,fa=[1,0,0,0,1,0,0,0,1];function pa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){da.fromArray(e,a);let o=i.x*Math.abs(da.x)+i.y*Math.abs(da.y)+i.z*Math.abs(da.z),s=t.dot(da),c=n.dot(da),l=r.dot(da);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ma=new U,ha=new V,ga=0,_a=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ga++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:an(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix4(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyNormalMatrix(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.transformDirection(e),this.setXYZ(t,ma.x,ma.y,ma.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=an(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},va=class extends _a{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ya=class extends _a{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ba=class extends _a{constructor(e,t,n){super(new Float32Array(e),t,n)}},xa=new Ti,Sa=new U,Ca=new U,wa=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let t=Sa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Sa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Ca)),this.expandByPoint(Sa.copy(e.center).sub(Ca)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ta=0,Ea=new G,eo=new ti,to=new U,no=new Ti,ro=new Ti,io=new U,ao=new U,oo=new U,so=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ya:va)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ea.makeRotationFromQuaternion(e),this.applyMatrix4(Ea),this}rotateX(e){return Ea.makeRotationX(e),this.applyMatrix4(Ea),this}rotateY(e){return Ea.makeRotationY(e),this.applyMatrix4(Ea),this}rotateZ(e){return Ea.makeRotationZ(e),this.applyMatrix4(Ea),this}translate(e,t,n){return Ea.makeTranslation(e,t,n),this.applyMatrix4(Ea),this}scale(e,t,n){return Ea.makeScale(e,t,n),this.applyMatrix4(Ea),this}lookAt(e){return eo.lookAt(e),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ba(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];no.setFromBufferAttribute(n),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,no.min),oo.addVectors(this.boundingBox.max,no.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(no.min),this.boundingBox.expandByPoint(no.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(no.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ro.setFromBufferAttribute(n),this.morphTargetsRelative?(ao.addVectors(no.min,ro.min),oo.addVectors(no.max,ro.max),no.expandByPoint(ao),no.expandByPoint(oo)):(no.expandByPoint(ro.min),no.expandByPoint(ro.max))}no.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)io.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(io));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)io.fromBufferAttribute(a,t),o&&(to.fromBufferAttribute(e,t),io.add(to)),r=Math.max(r,n.distanceToSquared(io))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _a(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new V,p=new V,m=new V,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _a(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)io.fromBufferAttribute(e,t),io.normalize(),e.setXYZ(t,io.x,io.y,io.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _a(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},co=new U,lo=new U,uo=new W,fo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=co.subVectors(n,t).cross(lo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uo.getNormalMatrix(e),r=this.coplanarPoint(co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},po=0,mo=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=L,this.stencilZFail=L,this.stencilZPass=L,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ho=new U,go=new U,_o=new U,vo=new U,yo=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ho)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ho.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ho.copy(this.origin).addScaledVector(this.direction,t),ho.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){go.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(go);let i=e.distanceTo(t)*.5,a=-this.direction.dot(_o),o=vo.dot(this.direction),s=-vo.dot(_o),c=vo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(go).addScaledVector(_o,d),f}intersectSphere(e,t){if(e.radius<0)return null;ho.subVectors(e.center,this.origin);let n=ho.dot(this.direction),r=ho.dot(ho)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ho)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,te=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,te=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,te=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*k,oe=ee-ne*k,se=A-M*j,ce=te-ne*j,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*k+de*j);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bo=class extends mo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xo=new G,So=new yo,Co=new wa,wo=new U,To=new U,Eo=new U,es=new U,ts=new U,ns=new U,rs=new U,is=new V,as=new V,os=new V,ss=new Sn,cs=new Sn,ls=new U,us=new U,ds=class extends ti{constructor(e=new so,t=new bo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){cs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ss.fromBufferAttribute(a[e],t),o?cs.addScaledVector(ss,r):cs.addScaledVector(ss.sub(n),r))}n.add(cs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(i),So.copy(e.ray).recast(e.near),Co.containsPoint(So.origin)===!1&&(So.intersectSphere(Co,wo)===null||So.origin.distanceToSquared(wo)>(e.far-e.near)**2)||(xo.copy(i).invert(),So.copy(e.ray).applyMatrix4(xo),(n.boundingBox===null||So.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,So)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,To),e.getVertexAttribute(`position`,c,Eo),e.getVertexAttribute(`position`,l,es);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;us.copy(s),us.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(us);return c<n.near||c>n.far?null:{distance:c,point:us.clone(),object:e}}(e,t,n,r,To,Eo,es,ls);if(u){let t=new U;wi.getBarycoord(ls,To,Eo,es,t),i&&(e.getVertexAttribute(`uv`,s,is),e.getVertexAttribute(`uv`,c,as),e.getVertexAttribute(`uv`,l,os),u.uv=new V().addScaledVector(is,t.x).addScaledVector(as,t.y).addScaledVector(os,t.z)),a&&(e.getVertexAttribute(`uv1`,s,is),e.getVertexAttribute(`uv1`,c,as),e.getVertexAttribute(`uv1`,l,os),u.uv1=new V().addScaledVector(is,t.x).addScaledVector(as,t.y).addScaledVector(os,t.z)),o&&(e.getVertexAttribute(`normal`,s,ts),e.getVertexAttribute(`normal`,c,ns),e.getVertexAttribute(`normal`,l,rs),u.normal=new U().addScaledVector(ts,t.x).addScaledVector(ns,t.y).addScaledVector(rs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};wi.getNormal(To,Eo,es,n.normal),u.face=n,u.barycoord=t}return u}var ps=class extends xn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=yl,l=yl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ms=class extends _a{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new G,gs=new G,_s=[],vs=new Ti,ys=new G,bs=new ds,xs=new wa,Ss=class extends ds{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ys)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),vs.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(vs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),xs.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,hs),gs.multiplyMatrices(n,hs),bs.matrixWorld=gs,bs.raycast(e,_s);for(let e=0,n=_s.length;e<n;e++){let n=_s[e];n.instanceId=i,n.object=this,t.push(n)}_s.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new wa,ws=new V(.5,.5),Ts=new U,Es=class{constructor(e=new fo,t=new fo,n=new fo,r=new fo,i=new fo,a=new fo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476+ws.distanceTo(e.center),Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ts.x=r.normal.x>0?e.max.x:e.min.x,Ts.y=r.normal.y>0?e.max.y:e.min.y,Ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ec=new G,tc=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Es),n[e].setFromProjectionMatrix(ec,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Es),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},nc=class extends xn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends xn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ic=class extends xn{constructor(e,t,n=m,r,i,a,o=yl,s=yl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _n(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ac=class extends ic{constructor(e,t=m,n=301,r,i,a=yl,o=yl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oc=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sc=class e extends so{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ba(c,3)),this.setAttribute(`normal`,new ba(l,3)),this.setAttribute(`uv`,new ba(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cc=class e extends so{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ba(a,3)),this.setAttribute(`normal`,new ba(o,3)),this.setAttribute(`uv`,new ba(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},lc=class e extends so{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ba(u,3)),this.setAttribute(`normal`,new ba(d,3)),this.setAttribute(`uv`,new ba(f,2));function _(n){let i=p,a=new V,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uc=class e extends lc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function t(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var pc=new U,mc=new U,hc=new t,gc=new t,_c=new t,vc=class extends dc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(mc.subVectors(n[0],n[1]).add(n[0]),s=mc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(pc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=pc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),hc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),gc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),_c.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(hc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),gc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),_c.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(hc.calc(o),gc.calc(o),_c.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},yc=class e extends so{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ba(p,3)),this.setAttribute(`normal`,new ba(m,3)),this.setAttribute(`uv`,new ba(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bc=class e extends so{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ba(s,3)),this.setAttribute(`normal`,new ba(c,3)),this.setAttribute(`uv`,new ba(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xc=class e extends so{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ba(p,3)),this.setAttribute(`normal`,new ba(m,3)),this.setAttribute(`uv`,new ba(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wc(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=Sc(e[n]);for(let e in r)t[e]=r[e]}return t}function wc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:dn.workingColorSpace}var Ec={clone:Sc,merge:n},el=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nl=class extends mo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=el,this.fragmentShader=tl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends nl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},il=class extends mo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends mo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ol(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ll=class extends cl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ul=class extends cl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dl=class extends cl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends cl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hl(n,t,g,y,r);i[p]=pl(x,o,_,b,m)}return i}};function pl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ml(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ml(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ol(t,this.TimeBufferType),this.values=ol(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ol(e.times,Array),values:ol(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sl(e.settings)&&(n.settings={inTangents:ol(e.settings.inTangents,Array),outTangents:ol(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sl(this.settings)&&(_l(this.settings.inTangents,e),_l(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sl(this.settings)&&(vl(this.settings.inTangents,e),vl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _l(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gl.prototype.ValueTypeName=``,gl.prototype.TimeBufferType=Float32Array,gl.prototype.ValueBufferType=Float32Array,gl.prototype.DefaultInterpolation=ct;var r=class extends gl{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=st,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName=`color`;var xl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}};xl.prototype.ValueTypeName=`number`;var Sl=class extends cl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)H.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Cl.prototype.ValueTypeName=`quaternion`,Cl.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends gl{constructor(e,t,n){super(e,t,n)}};wl.prototype.ValueTypeName=`string`,wl.prototype.ValueBufferType=Array,wl.prototype.DefaultInterpolation=st,wl.prototype.InterpolantFactoryMethodLinear=void 0,wl.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName=`vector`;var El={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(eu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!eu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function eu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var tu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},nu=class{constructor(e){this.manager=e===void 0?tu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ru=new WeakMap,iu=class extends nu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=El.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ru.get(a);e===void 0&&(e=[],ru.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=ru.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ru.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),El.remove(`image:${e}`);let n=ru.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ru.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),El.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},au=class extends nu{constructor(e){super(e)}load(e,t,n,r){let i=new xn,a=new iu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ou=new U,su=new H,cu=new U,lu=class extends ti{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ou,su,cu),cu.x===1&&cu.y===1&&cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,su,cu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ou,su,cu),cu.x===1&&cu.y===1&&cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,su,cu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},uu=new U,du=new V,fu=new V,pu=class extends lu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=en*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Et*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return en*2*Math.atan(Math.tan(Et*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uu.x,uu.y).multiplyScalar(-e/uu.z),uu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uu.x,uu.y).multiplyScalar(-e/uu.z)}getViewSize(e,t){return this.getViewBounds(e,du,fu),t.subVectors(fu,du)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Et*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mu=class extends lu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends so{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},gu=-90,_u=1,vu=class extends ti{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pu(gu,_u,e,t);r.layers=this.layers,this.add(r);let i=new pu(gu,_u,e,t);i.layers=this.layers,this.add(i);let a=new pu(gu,_u,e,t);a.layers=this.layers,this.add(a);let o=new pu(gu,_u,e,t);o.layers=this.layers,this.add(o);let s=new pu(gu,_u,e,t);s.layers=this.layers,this.add(s);let c=new pu(gu,_u,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yu=class extends pu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bu=RegExp(`[\\[\\]\\.:\\/]`,`g`),xu=`[^\\[\\]\\.:\\/]`,Su=`((?:WC+[\\/:])*)`.replace(`WC`,xu),Cu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xu),wu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xu),Tu=RegExp(`^`+Su+`([^\\[\\]:\\/]+)?`+Cu+wu+`$`),Eu=[`material`,`materials`,`bones`,`map`],ed=[`__proto__`,`constructor`,`prototype`],td=class{constructor(e,t,n){let r=n||nd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bu,``)}static parseTrackName(e){let t=Tu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Eu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ed.includes(r)||ed.includes(n.objectIndex)||ed.includes(i)||ed.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nd.Composite=td,nd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nd.prototype.GetterByBindingType=[nd.prototype._getValue_direct,nd.prototype._getValue_array,nd.prototype._getValue_arrayElement,nd.prototype._getValue_toArray],nd.prototype.SetterByBindingTypeAndVersioning=[[nd.prototype._setValue_direct,nd.prototype._setValue_direct_setNeedsUpdate,nd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nd.prototype._setValue_array,nd.prototype._setValue_array_setNeedsUpdate,nd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nd.prototype._setValue_arrayElement,nd.prototype._setValue_arrayElement_setNeedsUpdate,nd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nd.prototype._setValue_fromArray,nd.prototype._setValue_fromArray_setNeedsUpdate,nd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var rd=new U,id=new U,ad=new U,od=new U,sd=new U,cd=new U,ld=new U,ud=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){rd.subVectors(e,this.start),id.subVectors(this.end,this.start);let n=id.dot(id);if(n===0)return 0;let r=id.dot(rd)/n;return t&&(r=B(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=cd,n=ld){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;ad.subVectors(c,o),od.subVectors(l,s),sd.subVectors(o,s);let u=ad.dot(ad),d=od.dot(od),f=od.dot(sd);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=B(a,0,1);else{let e=ad.dot(sd);if(d<=r)a=0,i=B(-e/u,0,1);else{let t=ad.dot(od),n=u*d-t*t;i=n===0?0:B((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=B(-e/u,0,1)):a>1&&(a=1,i=B((t-e)/u,0,1))}}return t.copy(o).addScaledVector(ad,i),n.copy(s).addScaledVector(od,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function dd(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case A:return e*t*4/i.components*i.byteLength;case te:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case N:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pd(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},md=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sc(5,5,5),i=new nl({name:`CubemapFromEquirect`,uniforms:Sc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ds(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new vu(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vu(1,10,null),this._boxMesh=new ds(new sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gd(e,t,n){return new md(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:F,depthBuffer:n})}function _d(e,t,n){return new nl({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vd(e){return _d(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function yd(e){return _d(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bd=256,xd=256,Sd=512,Cd=class{constructor(e){this._cubeMapGenerator=new hd(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(rn(6/i),16),bd),s=Math.min(2*a,xd),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gd(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_d(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(rn(n),xd),Sd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gd(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},wd={basic:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:n([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:n([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:n([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:n([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:n([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:n([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:n([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:n([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:n([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:n([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};wd.physical={uniforms:n([wd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var Td={r:0,b:0,g:0},Ed=new G,ef=new W;ef.set(-1,0,0,0,1,0,0,0,1);function tf(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Cd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Td,Tc(e)),n.buffers.color.setClear(Td.r,Td.g,Td.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ds(new sc(1,1,1),new nl({name:`BackgroundCubeMaterial`,uniforms:Sc(wd.backgroundCube.uniforms),vertexShader:wd.backgroundCube.vertexShader,fragmentShader:wd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ef),l.material.toneMapped=dn.getTransfer(i.colorSpace)!==I,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ds(new yc(2,2),new nl({name:`BackgroundMaterial`,uniforms:Sc(wd.background.uniforms),vertexShader:wd.background.vertexShader,fragmentShader:wd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=dn.getTransfer(i.colorSpace)!==I,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function nf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function af(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function of(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fo,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sf=256,cf=3,lf=20,uf=256,df=16,ff=3,pf=new U,mf=new K,hf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hd(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(mf));let h=new vu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,rn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gd(e,!1,!1),n=Math.log2(e)-cf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gd(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_d(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`),this._integrationMaterial=_d(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/df);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ff)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(uf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_d(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function gf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new hf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new md(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function _f(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function vf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ya:va)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function yf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function bf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function xf(e,t,n){let r=new WeakMap,i=new Sn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Sf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Cf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function wf(e,t,n,r,i,a){let o=new wn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new so;u.setAttribute(`position`,new ba([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ba([0,2,0,0,2,0],2));let d=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ds(u,d),p=new mu(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new wn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ic(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},dn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Cf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Tf=new xn,Ef=new ic(1,1),ep=new ac(1),tp=new Tn,np=new e,rp=new nc,ip=[],ap=[],op=new Float32Array(16),sp=new Float32Array(9),cp=new Float32Array(4);function lp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ip[i];if(a===void 0&&(a=new Float32Array(i),ip[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function up(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function dp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function fp(e,t){let n=ap[t];n===void 0&&(n=new Int32Array(t),ap[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function pp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(up(n,t))return;e.uniform2fv(this.addr,t),dp(n,t)}}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(up(n,t))return;e.uniform3fv(this.addr,t),dp(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(up(n,t))return;e.uniform4fv(this.addr,t),dp(n,t)}}function _p(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(up(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),dp(n,t)}else{if(up(n,r))return;cp.set(r),e.uniformMatrix2fv(this.addr,!1,cp),dp(n,r)}}function vp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(up(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),dp(n,t)}else{if(up(n,r))return;sp.set(r),e.uniformMatrix3fv(this.addr,!1,sp),dp(n,r)}}function yp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(up(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),dp(n,t)}else{if(up(n,r))return;op.set(r),e.uniformMatrix4fv(this.addr,!1,op),dp(n,r)}}function bp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(up(n,t))return;e.uniform2iv(this.addr,t),dp(n,t)}}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(up(n,t))return;e.uniform3iv(this.addr,t),dp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(up(n,t))return;e.uniform4iv(this.addr,t),dp(n,t)}}function wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(up(n,t))return;e.uniform2uiv(this.addr,t),dp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(up(n,t))return;e.uniform3uiv(this.addr,t),dp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(up(n,t))return;e.uniform4uiv(this.addr,t),dp(n,t)}}function tm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function nm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?tm(Ef):Tf,n.setTexture2D(t||a,i)}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||np,i)}function im(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?tm(ep):rp,n.setTextureCube(t||a,i)}function am(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||tp,i)}function om(e,t){e.uniform1fv(this.addr,t)}function sm(e,t){let n=lp(t,this.size,2);e.uniform2fv(this.addr,n)}function cm(e,t){let n=lp(t,this.size,3);e.uniform3fv(this.addr,n)}function lm(e,t){let n=lp(t,this.size,4);e.uniform4fv(this.addr,n)}function um(e,t){let n=lp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dm(e,t){let n=lp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fm(e,t){let n=lp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pm(e,t){e.uniform1iv(this.addr,t)}function mm(e,t){e.uniform2iv(this.addr,t)}function hm(e,t){e.uniform3iv(this.addr,t)}function gm(e,t){e.uniform4iv(this.addr,t)}function _m(e,t){e.uniform1uiv(this.addr,t)}function vm(e,t){e.uniform2uiv(this.addr,t)}function ym(e,t){e.uniform3uiv(this.addr,t)}function bm(e,t){e.uniform4uiv(this.addr,t)}function xm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i),o;up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?tm(Ef):Tf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i);up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||np,a[e])}function Cm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i),o;up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?tm(ep):rp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wm(e,t,n){let r=this.cache,i=t.length,a=fp(n,i);up(r,a)||(e.uniform1iv(this.addr,a),dp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||tp,a[e])}var Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return pp;case 35664:return mp;case 35665:return hp;case 35666:return gp;case 35674:return _p;case 35675:return vp;case 35676:return yp;case 5124:case 35670:return bp;case 35667:case 35671:return xp;case 35668:case 35672:return Sp;case 35669:case 35673:return Cp;case 5125:return wp;case 36294:return Tp;case 36295:return Ep;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return rm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return am}}(t.type)}},Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return om;case 35664:return sm;case 35665:return cm;case 35666:return lm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return hm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return vm;case 36295:return ym;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return wm}}(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function nh(e,t){e.seq.push(t),e.map[t.id]=t}function rh(e,t,n){let r=e.name,i=r.length;for(th.lastIndex=0;;){let a=th.exec(r),o=th.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nh(n,l===void 0?new Tm(s,e,t):new Em(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eh(s),nh(n,e)),n=e}}}var ih=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ah(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oh=37297,sh=0,ch=new W;function lh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var uh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dh=new U;function fh(e){return e!==``}function ph(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hh=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(e){return e.replace(hh,_h)}function _h(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return gh(n)}var vh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(e){return e.replace(vh,bh)}function bh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function xh(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Sh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Ch={302:`ENVMAP_MODE_REFRACTION`},wh={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Th(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Sh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ch[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:wh[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(fh).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(fh).join(`
`)).length>0&&(g+=`
`)):(h=[xh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(fh).join(`
`),g=[xh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=uh[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){dn._getMatrix(ch,dn.workingColorSpace,e);let t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(dn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case I:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(dn.getLuminanceCoefficients(dh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dh.x.toFixed(4)}, ${dh.y.toFixed(4)}, ${dh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(fh).join(`
`)),o=gh(o),o=ph(o,n),o=mh(o,n),s=gh(s),s=ph(s,n),s=mh(s,n),o=yh(o),s=yh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ah(i,i.VERTEX_SHADER,v),x=ah(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lh(i,b,`vertex`),n=lh(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ih(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,oh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Eh=0,eg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tg(e),t.set(e,n)),n}},tg=class{constructor(e){this.id=Eh++,this.code=e,this.usedTimes=0}};function ng(e,t,n,r,i,a){let o=new ur,s=new eg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wd[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:dn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?pt.length-1:null,envMapSize:N?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&dn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&dn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wd[t];n=Ec.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new Th(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ig(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ag(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function og(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ig),r.length>1&&r.sort(t||ag),i.length>1&&i.sort(t||ag)}}}function sg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new og,e.set(t,[i])):n>=r.length?(i=new og,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var lg=0;function ug(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dg(e){let t=new cg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ug);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fg(e){let t=new dg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fg(e),t.set(n,[a])):r>=i.length?(a=new fg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`,gg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],_g=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],vg=new G,yg=new U,bg=new U;function xg(e,t,n){let r=new Es,i=new V,a=new V,s=new Sn,c=new il,l=new al,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new nl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:mg,fragmentShader:hg}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new so;v.setAttribute(`position`,new _a(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ds(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new wn(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new ic(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=yl,f.map.depthTexture.magFilter=yl}else u.isPointLight?(f.map=new md(i.x),f.map.depthTexture=new ac(i.x,m)):(f.map=new wn(i.x,i.y),f.map.depthTexture=new ic(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=yl,f.map.depthTexture.magFilter=yl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),yg.setFromMatrixPosition(u.matrixWorld),e.position.copy(yg),bg.copy(e.position),bg.add(gg[t]),e.up.copy(_g[t]),e.lookAt(bg),e.updateMatrixWorld(),n.makeTranslation(-yg.x,-yg.y,-yg.z),vg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(vg,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new wn(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sg(e,t){let n=new function(){let t=!1,n=new Sn,r=null,i=new Sn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Sn().fromArray(ne),N=new Sn().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ee-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Cg(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new V,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):vt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:dn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,M),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[En]:e.REPEAT,[fc]:e.CLAMP_TO_EDGE,[Cc]:e.MIRRORED_REPEAT},ce={[yl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&St(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=yl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:yl),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),A(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=dn.getPrimaries(dn.workingColorSpace),r=i.colorSpace===``?null:dn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=dd(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=dd(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(dn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),A(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}y.clear(),g.clear()}}function wg(e,t){return{convert:function(n,r=``){let i,a=dn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,e_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new oc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nl({vertexShader:Tg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ds(new yc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},t_=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new e_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,ee=null,k=null,A=new pu;A.viewport=new Sn;let te=new pu;te.viewport=new Sn;let j=[A,te],M=new yu,ne=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new ic(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new wn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=en*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new fd;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new pu,o.layers.enable(n),o.viewport=new Sn,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new oc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},n_=new G,r_=new W;r_.set(-1,0,0,0,1,0,0,0,1);function i_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(r_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tc(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function a_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),s_=null,c_=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([A,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new Sn,ge=new Sn,_e=null,ve=new K(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new Sn(0,0,be,xe),Ee=new Sn(0,0,be,xe),et=!1,tt=new Es,nt=new tc,rt=!1,it=!1,at=new G,ot=new U,st=new Sn,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,L,gt,yt,xt,St,Ct,wt,Tt,Et,en,tn,B,nn,rn,an,V,H,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),z(`WebGLRenderer: `+e.message),e}function sn(){ft=new _f(P),ft.init(),V=new wg(P,ft),pt=new af(P,ft,e,V),F=new Sg(P,ft),pt.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new bf(P),I=new rg,L=new Cg(P,ft,F,I,pt,V,ht),gt=new gf(N),yt=new pd(P),H=new nf(P,yt),xt=new vf(P,yt,ht,H),St=new Sf(P,xt,yt,H,ht),nn=new xf(P,pt,L),en=new of(I),Ct=new ng(N,gt,ft,pt,H,en),wt=new i_(N,I),Tt=new sg,Et=new pg(ft),B=new tf(N,gt,F,St,S,u),tn=new xg(N,St,pt),on=new a_(P,ht,pt,F),rn=new rf(P,ft,ht),an=new yf(P,ft,ht),ht.programs=Ct.programs,N.capabilities=pt,N.extensions=ft,N.properties=I,N.renderLists=Tt,N.shadowMap=tn,N.state=F,N.info=ht}C!==1009&&(ie=new wf(C,t.width,t.height,s,r,i));let W=new t_(N,P);function cn(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),ae=!0}function ln(){bt(`WebGLRenderer: Context Restored.`),ae=!1;let e=ht.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;sn(),ht.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function un(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){oe!==null&&e.isNodeMaterial&&oe.setObject(r,e),rt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){W.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=B.getClearColor(),r=B.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),ie!==null&&ie.dispose(),B.dispose(),Tt.dispose(),Et.dispose(),L.dispose(),I.dispose(),gt.dispose(),St.dispose(),xt.dispose(),H.dispose(),on.dispose(),Ct.dispose(),W.dispose(),W.removeEventListener(`sessionstart`,hn),W.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),L.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:dn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=M.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):En(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,L),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,L),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,L),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,L)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,L),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,L),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&nn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(s_===null&&(s_=new ps(o_,16,16,ee,g),s_.name=`DFG_LUT`,s_.minFilter=o,s_.magFilter=o,s_.wrapS=fc,s_.wrapT=fc,s_.generateMipmaps=!1,s_.needsUpdate=!0),s_)),E){if(O.setValue(P,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&wt.refreshFogUniforms(k,a),wt.refreshMaterialUniforms(k,r,Se,xe,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}ih.upload(P,er(b),k,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ih.upload(P,er(b),k,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;H.setup(i,r,c,n,l);let _,v=rn;if(l!==null&&(_=yt.get(l),(v=an).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?yt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),oe!==null&&oe.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),oe!==null&&oe.updateLights(M.state.lightsArray),it=this.localClippingEnabled,(rt=en.init(this.clippingPlanes,it))===!0&&en.setGlobalState(this.clippingPlanes,t),oe!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),M=re.pop(),oe!==null&&oe.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new fd;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,st.z,s,t)}}else a.visible&&j.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),rt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new wn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ve),(ye=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),lt&&B.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),rt===!0&&en.setGlobalState(N.clippingPlanes,r),xn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){oe!==null&&i.isNodeMaterial&&oe.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=Ct.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ih.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,W.setAnimationLoop(e),e===null?_n.stop():_n.start()},W.addEventListener(`sessionstart`,hn),W.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=W.enabled===!0&&W.isPresenting===!0,r=ie!==null&&(fe===null||n)&&ie.begin(N,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(t),t=W.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,fe),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=L.getTextureUnits(),re.push(M),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,_t,t.reversedDepth),it=this.localClippingEnabled,rt=en.init(this.clippingPlanes,it),j=Tt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,N.sortObjects)}vn(e,t,0,N.sortObjects),j.finish(),oe!==null&&oe.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Ce,we),(lt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1)&&B.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),rt===!0&&en.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);lt&&B.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(j,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),lt&&B.render(e),yn(j,e,t)}fe!==null&&de===0&&(L.updateMultisampleRenderTarget(fe),L.updateRenderTargetMipmap(fe)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),H.resetDefaultState(),pe=-1,me=null,re.pop(),re.length>0?(M=re[re.length-1],L.setTextureUnits(M.state.textureUnits),rt===!0&&en.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,oe!==null&&oe.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,V.convert(c),V.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,V.convert(u),V.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=V.convert(t.format),_=V.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),H.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dn._getDrawingBufferColorSpace(e),t.unpackColorSpace=dn._getUnpackColorSpace()}},l_=`#3a2436`,u_={bg:`#fff7e8`,fg:`#33222f`,hot:`#e8501a`,cool:`#1f8fa6`},d_=`#ffe27a`,Y=[`#ffe27a`,`#ff7a1f`],f_=1.35,p_=[`#ff6a1f`,`#18a7a0`,`#e23b3b`,`#ffb81f`,`#7a5cf0`,`#2f7fe0`,`#f0609a`,`#5cb84a`],m_={dark:[`#2b2630`,`#403a47`],metal:[`#9198a4`,`#d2d7de`],glass:[`#24445c`,`#4f86a3`],skin:[`#d99a6c`,`#efbd94`],cloth:[`#3f5f8c`,`#5a7fae`],leather:[`#6b3f2a`,`#8c5638`],glow:[`#ffd27a`,`#fff0b8`],wood:[`#a0683f`,`#c58d58`],wood2:[`#cf9d63`,`#e8bf86`],wall:[`#f5e2c6`,`#fff3df`],wall2:[`#f0b98f`,`#f9d3ad`],roof:[`#d2532c`,`#ec7a45`],roof2:[`#b5403a`,`#d5624c`],window:[`#3f8496`,`#62abb8`],stone:[`#bfb0a2`,`#ded2c4`],hull:[`#5a6276`,`#7b859b`],deck:[`#b08355`,`#cc9f73`],hullred:[`#cf3a2c`,`#ea5a43`],grey:[`#a3a9b3`,`#c0c5cc`],white:[`#f4ecdf`,`#ffffff`],black:[`#1b171f`,`#26222b`],orange:[`#f05a1a`,`#ff8433`],rope:[`#c8a878`,`#e2c799`],land:[`#888888`,`#aaaaaa`],paper:[`#f4f0e6`,`#fffdf6`],paper2:[`#e6dcc6`,`#f3ead8`],gold:[`#eda62c`,`#ffcb52`],tyre:[`#231f28`,`#332e39`],green:[`#4f9a4c`,`#7cc05f`],paint1:[`#e8521a`,`#ff7c30`],paint2:[`#fbeed6`,`#fffaf0`],paint3:[`#24406b`,`#34588c`],clay:[`#b9623f`,`#d98258`],clay2:[`#dba27c`,`#f0c09c`],sea1:[`#1f9c9c`,`#43c3b6`],sea2:[`#ffe2ae`,`#fff1d0`],sea3:[`#8a55c0`,`#ab78dc`],sea4:[`#e88fc4`,`#f6b2d8`],pink:[`#f0789a`,`#ff9db4`],blue:[`#3f7fc0`,`#62a2dc`],screen:[`#dfe9fb`,`#f7faff`],bezel:[`#1d2030`,`#34394e`],mint:[`#35c49a`,`#6fe3bd`],sky:[`#3fa4f0`,`#74c4ff`],violet:[`#7a52e8`,`#a07dff`],coral:[`#f0543f`,`#ff7f66`],lemon:[`#f7c531`,`#ffe067`],note:[`#f6d13c`,`#ffe876`],noteb:[`#7cc3ee`,`#a9dcfa`],notep:[`#f590b4`,`#ffb6cf`],noteg:[`#9fd66a`,`#c3ec94`],sheet:[`#ece6f4`,`#fbf8ff`],sheet2:[`#e9e2d4`,`#fffaf0`],card:[`#c08a54`,`#dcab74`],cardin:[`#a87444`,`#c08c58`],tape:[`#e8d3a4`,`#f6e8c4`],mat:[`#1f7a62`,`#2f977a`],bed:[`#2c2f3a`,`#444956`],lumber:[`#c98d52`,`#e4b073`],steel:[`#a9b2bf`,`#dde3ea`],terra:[`#c2633c`,`#dd8157`],terra2:[`#a24a2e`,`#c4653f`],cream:[`#ecd9bd`,`#fff2dc`],pageR:[`#e23232`,`#f4524a`],pageY:[`#f8c81c`,`#ffe04f`],pageB:[`#1f86e0`,`#46a9f8`],pageW:[`#f1ead9`,`#fffaee`],toyR:[`#e02f3a`,`#f5525a`],toyB:[`#1f6fd8`,`#3f92f2`],toyY:[`#f8bd1a`,`#ffd84a`],toyG:[`#34a853`,`#56c871`],toyW:[`#f0ebe2`,`#ffffff`],moss:[`#6f9a48`,`#93bc62`],gravel:[`#e2d8c6`,`#f4ecdd`],pond:[`#2f9fc0`,`#5cc8dc`],flesh:[`#f27a86`,`#ff9fa6`],rind:[`#84b83c`,`#aed860`],asphalt:[`#57535f`,`#726d7a`],track:[`#d2512f`,`#ea6d47`],lawn:[`#7fc05a`,`#a3db78`],folder:[`#e0ab54`,`#f3c877`],marble:[`#f3e3e4`,`#fff8f6`],hot1:[`#5fc6e8`,`#86dcf4`],hot2:[`#7ada6a`,`#a0ec8c`],hot3:[`#ffd23f`,`#ffe470`],hot4:[`#f2402f`,`#ff6a50`],plum:[`#7a3a6a`,`#9c5688`]},h_={sun:[-.62,.46,-.5],sunCol:`#ffe9c2`,shade:`#6277ab`,bounce:`#efbf98`,top:`#2f82d2`,mid:`#7fc2ea`,low:`#ffe9cc`,glow:`#ffd79a`,haze:4e-4,sea:[`#72dccb`,`#2a9fb8`,`#1c6699`],foam:`#fffaf0`,cloud:[`#fffdf6`,`#a9c3e4`],grass:[`#b9d15c`,`#86b64c`,`#4d8f4c`],rock:[`#f6e2c8`,`#d9b795`,`#a2867f`],sand:[`#f8dfae`,`#ebc88e`],path:`#f0c791`,leaves:[[`#a5cc55`,`#48854a`],[`#ffc845`,`#d97f2c`],[`#ff9fae`,`#d0587a`],[`#5fae6c`,`#2a6a55`]],trees:[`leaf1`,`leaf2`],tint:`#f05a1a`,tint2:`#ffd27a`},g_=(e,t={})=>({...h_,...t,key:e}),__={main:g_(`main`),uiux:g_(`uiux`,{top:`#2a6fd0`,mid:`#79d0e6`,low:`#e6fbe8`,shade:`#5a78b8`,bounce:`#b8ecd8`,grass:[`#8fe0b4`,`#55bf9a`,`#2b8f86`],rock:[`#eef4f6`,`#c2d4e0`,`#8398b8`],sand:[`#e6f0d0`,`#cfe0b8`],path:`#d8eede`,leaves:[[`#5fd6b4`,`#1f8a86`],[`#ff9a5a`,`#e0562a`],[`#8fb4ff`,`#4a68d0`],[`#3fb0a0`,`#186a70`]],sea:[`#8af0dc`,`#2fb4c8`,`#2468b0`],tint:`#19a89a`,tint2:`#a8ffe6`}),uxr:g_(`uxr`,{top:`#4a5cb8`,mid:`#a6a8e8`,low:`#ffe6ea`,shade:`#6a62b0`,bounce:`#e6c0e0`,glow:`#ffd6c8`,grass:[`#c4c8f0`,`#9a9ede`,`#6a6cb8`],rock:[`#f6e8ee`,`#d8bcd0`,`#9880a8`],sand:[`#fbe4d8`,`#eccabf`],path:`#fff3dc`,leaves:[[`#b79cf0`,`#6a50b8`],[`#ffd070`,`#e08a3a`],[`#f29ccc`,`#b8508e`],[`#7c8ee0`,`#4350a0`]],sea:[`#a8e4ea`,`#5a98d0`,`#4058a8`],tint:`#6a55d0`,tint2:`#e6d6ff`}),toy:g_(`toy`,{top:`#3a94ea`,mid:`#a6d8f8`,low:`#fff0c8`,shade:`#8a70c8`,bounce:`#ffc4c8`,grass:[`#ffb3c6`,`#ff8fae`,`#e0628e`],rock:[`#fff2d8`,`#ffd49a`,`#e8a070`],sand:[`#fff3c0`,`#ffe392`],path:`#ffe06a`,leaves:[[`#ff6f8a`,`#d03464`],[`#ffd23f`,`#ee9a24`],[`#5fc8f0`,`#2a88cc`],[`#8adc6a`,`#3fa050`]],trees:[`lolly1`,`lolly2`],sea:[`#9cf0ea`,`#38b8e8`,`#2a72cc`],tint:`#ff5a86`,tint2:`#ffe06a`}),pack:g_(`pack`,{top:`#2f8cc4`,mid:`#9fdcd4`,low:`#f6f8cc`,shade:`#4f7a90`,bounce:`#d6e89a`,grass:[`#9fcc4a`,`#64a83c`,`#2f7a3e`],rock:[`#ead2ac`,`#c39a6c`,`#8a6a54`],sand:[`#f4e0a8`,`#e6c888`],path:`#e8c08a`,leaves:[[`#86c43f`,`#2f7a34`],[`#ff9db0`,`#d85a78`],[`#d8e05a`,`#8fa82e`],[`#4c9c48`,`#1f5c38`]],trees:[`leaf1`,`palm1`],sea:[`#92ecb4`,`#2fa898`,`#1a6c80`],tint:`#4fa83a`,tint2:`#e6ff9a`}),prod:g_(`prod`,{sun:[-.66,.36,-.52],sunCol:`#ffd9a0`,top:`#4a6cc0`,mid:`#f0b89a`,low:`#ffd89a`,glow:`#ffc070`,shade:`#7a62a8`,bounce:`#ffb48a`,haze:46e-5,grass:[`#f0c85a`,`#d8a03c`,`#a06c38`],rock:[`#ffdcb4`,`#eaa676`,`#a86c68`],sand:[`#ffdf9c`,`#f4c070`],path:`#fff0d0`,leaves:[[`#ffb23f`,`#d0641f`],[`#ff7a4a`,`#c0382c`],[`#ffe070`,`#d89a2a`],[`#c0a83c`,`#7a6428`]],sea:[`#8ae0c8`,`#3a94b0`,`#345c98`],cloud:[`#fff0da`,`#d8a4b4`],tint:`#ff7a1f`,tint2:`#ffe0a0`}),form:g_(`form`,{top:`#3f8fbc`,mid:`#c8d8c8`,low:`#ffe0b4`,shade:`#8a6488`,bounce:`#ffb48c`,grass:[`#eab27a`,`#d48a58`,`#a85c44`],rock:[`#f2b088`,`#cf7450`,`#8c4640`],sand:[`#ffd8a4`,`#efb67c`],path:`#ffe8c8`,leaves:[[`#7cb46a`,`#2f6e54`],[`#a4c060`,`#5a8440`],[`#ff9a6a`,`#c8503c`],[`#5c9c70`,`#28584c`]],trees:[`cactus1`,`cactus2`],sea:[`#a0ecd4`,`#3aa8a8`,`#24708c`],tint:`#c8582e`,tint2:`#ffd8b0`}),comm:g_(`comm`,{top:`#1766e0`,mid:`#46b8f8`,low:`#fff2a8`,shade:`#5a54c8`,bounce:`#ffd0e4`,glow:`#fff2a0`,grass:[`#ffd83f`,`#f5b428`,`#d07a2a`],rock:[`#fff4e0`,`#ffc88a`,`#d87a68`],sand:[`#fff2b0`,`#ffe07a`],path:`#ff8a6a`,leaves:[[`#ff5a4a`,`#c0243c`],[`#4ac0f0`,`#1f70c8`],[`#ffe04a`,`#eca020`],[`#48c078`,`#1c7c5c`]],trees:[`mush1`,`puff1`],sea:[`#7cf4e8`,`#22b0f0`,`#1a5cd0`],cloud:[`#ffffff`,`#b4d0ff`],tint:`#ee3a3a`,tint2:`#fff07a`}),fun:g_(`fun`,{grass:[`#c8e060`,`#8cc84a`,`#4c9a50`],leaves:[[`#ff8fae`,`#d8487c`],[`#ffd23f`,`#ee9a24`],[`#8adc6a`,`#3fa050`],[`#5fc8f0`,`#2a88cc`]],trees:[`puff1`,`puff2`]}),fire:g_(`fire`,{grass:[`#8fb04a`,`#5c8a40`,`#3a6438`],rock:[`#a88a88`,`#74586a`,`#4a3448`],sand:[`#8a7480`,`#6c5868`],path:`#ff9a4a`,leaves:[[`#8fc04a`,`#3a743a`],[`#ff8a3a`,`#c83a24`],[`#ffc040`,`#d87420`],[`#4c8a4c`,`#204a38`]],trees:[`palm1`,`leaf1`]}),beach:g_(`beach`,{grass:[`#c4dc64`,`#8cbc4c`,`#4f9450`],sand:[`#ffecb8`,`#fbd894`],leaves:[[`#86c850`,`#2f7c46`],[`#b0d858`,`#5c9a40`],[`#ff9db0`,`#d85a78`],[`#4ca858`,`#1c6444`]],trees:[`palm1`,`palm1`]})};dn.enabled=!1;var v_=e=>new K(e),X={uTime:{value:0},uCam:{value:new U},uSun:{value:new U(0,1,0)},uSunCol:{value:v_(`#fff`)},uShade:{value:v_(`#88f`)},uBounce:{value:v_(`#fff`)},uTop:{value:v_(`#08f`)},uMid:{value:v_(`#8cf`)},uLow:{value:v_(`#fff`)},uGlow:{value:v_(`#fff`)},uHaze:{value:new V(4e-4,f_)},uNoise:{value:null},uShadow:{value:null},uShadowM:{value:new G},uShadowOn:{value:1},uInk:{value:v_(l_)},uRes:{value:new V(1,1)},uWho:{value:new U},uFace:{value:new U(0,0,-1)},uNight:{value:0},uDeep:{value:null},uDeepAt:{value:new U(0,0,0)},uSea0:{value:v_(`#fff`)},uSea1:{value:v_(`#fff`)},uSea2:{value:v_(`#fff`)},uFoam:{value:v_(`#fff`)},uCl0:{value:v_(`#fff`)},uCl1:{value:v_(`#fff`)}};function y_(e=256){let t=new Uint8Array(e*e*4),n=e=>{let t=e;return()=>((t=Math.imul(t^t>>>15,0x85ebca77)+0x6d2b79f5|0)>>>0)/4294967296};for(let r=0;r<4;r++){let i=new Float32Array(e*e),a=1,o=0;for(let t=[4,8,6,32][r];t<=[16,128,12,128][r];t*=2){let s=n(r*977+t*31+7),c=Float32Array.from({length:t*t},s),l=e/t;for(let n=0;n<e;n++)for(let r=0;r<e;r++){let o=r/l,s=n/l,u=o|0,d=s|0,f=o-u,p=s-d;f=f*f*(3-2*f),p=p*p*(3-2*p);let m=c[d*t+u],h=c[d*t+(u+1)%t],g=c[(d+1)%t*t+u],_=c[(d+1)%t*t+(u+1)%t];i[n*e+r]+=(m+(h-m)*f+(g+(_-g)*f-m-(h-m)*f)*p)*a}o+=a,a*=.5}for(let n=0;n<e*e;n++)t[n*4+r]=Math.max(0,Math.min(255,((i[n]/o-.5)*1.7+.5)*255))}let r=new ps(t,e,e,w);return r.wrapS=r.wrapT=En,r.minFilter=c,r.magFilter=o,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var b_=__.main;function x_(e){b_=e,X.uSun.value.set(...e.sun).normalize(),X.uSunCol.value.set(e.sunCol),X.uShade.value.set(e.shade),X.uBounce.value.set(e.bounce),X.uTop.value.set(e.top),X.uMid.value.set(e.mid),X.uLow.value.set(e.low),X.uGlow.value.set(e.glow),X.uHaze.value.set(e.haze,f_),X.uNoise.value??=y_(),X.uSea0.value.set(e.sea[0]),X.uSea1.value.set(e.sea[1]),X.uSea2.value.set(e.sea[2]),X.uFoam.value.set(e.foam),X.uCl0.value.set(e.cloud[0]),X.uCl1.value.set(e.cloud[1])}var S_={dusk:{sunCol:`#ffb06a`,shade:`#5c4c90`,bounce:`#e8907a`,top:`#37408e`,mid:`#e58c86`,low:`#ffbe78`,glow:`#ff8a48`,sea:[`#f0b09a`,`#5f6aa8`,`#2c3474`],foam:`#ffe6d0`,cloud:[`#ffd0a8`,`#8a6298`]},night:{sunCol:`#7488cf`,shade:`#141b42`,bounce:`#1b2349`,top:`#040820`,mid:`#0c1840`,low:`#23407c`,glow:`#4465b4`,sea:[`#1c7a94`,`#0b3260`,`#04142f`],foam:`#9fe6ee`,cloud:[`#56689f`,`#161f44`]}},C_=[[0,`day`],[.42,`day`],[.47,`dusk`],[.53,`night`],[.9,`night`],[.945,`dusk`],[.99,`day`],[1.01,`day`]],w_=new K,T_=new K,E_=new U,e1=new U(.52,.56,.58).normalize();function t1(e){let t=0;for(;t<C_.length-2&&C_[t+1][0]<=e;)t++;let[n,r]=C_[t],[i,a]=C_[t+1],o=Math.max(0,Math.min(1,(e-n)/(i-n))),s=o*o*(3-2*o),c=e=>e===`day`?b_:S_[e],l=c(r),u=c(a),d=(e,t,n)=>e.value.copy(w_.set(t)).lerp(T_.set(n),s);d(X.uSunCol,l.sunCol,u.sunCol),d(X.uShade,l.shade,u.shade),d(X.uBounce,l.bounce,u.bounce),d(X.uTop,l.top,u.top),d(X.uMid,l.mid,u.mid),d(X.uLow,l.low,u.low),d(X.uGlow,l.glow,u.glow),d(X.uSea0,l.sea[0],u.sea[0]),d(X.uSea1,l.sea[1],u.sea[1]),d(X.uSea2,l.sea[2],u.sea[2]),d(X.uFoam,l.foam,u.foam),d(X.uCl0,l.cloud[0],u.cloud[0]),d(X.uCl1,l.cloud[1],u.cloud[1]);let f=+(r===`night`),p=+(a===`night`);X.uNight.value=f+(p-f)*s;let m=X.uSun.value.set(...b_.sun).normalize();if(E_.set(m.x,.09,m.z).normalize(),r!==a){let e=r===`day`?s:a===`day`?1-s:1;if(f||p){let e=X.uNight.value;e>.5?m.copy(e1):(m.copy(E_),m.y=.09-e*.26,m.normalize()),X.uSunCol.value.lerp(w_.copy(X.uShade.value),1-Math.abs(2*e-1))}else m.lerp(E_,e).normalize()}else f&&m.copy(e1)}var n1=`
precision highp float; precision highp sampler2DShadow;
uniform float uTime, uShadowOn, uNight; uniform vec3 uFace, uCam, uSun, uSunCol, uShade, uBounce, uTop, uMid, uLow, uGlow, uInk, uWho; uniform vec2 uHaze, uRes; uniform sampler2D uNoise; uniform sampler2DShadow uShadow; uniform mat4 uShadowM;
#define sat(x) clamp(x, 0., 1.)
vec3 sky(vec3 d) {
  float h = d.y, s = max(0., dot(d, uSun));
  vec3 c = mix(uLow, uMid, smoothstep(-.03, .23, h)); c = mix(c, uTop, smoothstep(.12, .80, h));
  // slow turning sun rays, very faint, like a cartoon title card
  vec3 a = normalize(cross(uSun, vec3(0., 1., 0.))), b = cross(a, uSun); float ray = smoothstep(.42, .58, abs(fract(atan(dot(d, b), dot(d, a)) * 12. / 6.28318 + uTime * .006) * 2. - 1.)); c += uSunCol * ray * smoothstep(.35, .97, s) * .055;
  c = mix(c, uGlow, pow(s, 5.) * .48 * (1. - smoothstep(.0, .75, h) * .6)); c += uSunCol * (pow(s, 90.) * .32 + smoothstep(.9982, .9988, s)); return c;
}
float shadowAt(vec3 wp, vec3 n) {
  if (uShadowOn < .5) return 1.;
  vec4 q = uShadowM * vec4(wp + n * .22, 1.); vec3 p = q.xyz; vec2 e = abs(p.xy - .5); float edge = smoothstep(.40, .49, max(e.x, e.y)); if (edge >= 1. || p.z > 1.) return 1.;
  float s = 0., r = 1.25 / 2048.; p.z -= .0009;
  s += texture(uShadow, p + vec3(-r, -r * .4, 0.)); s += texture(uShadow, p + vec3(r, r * .4, 0.)); s += texture(uShadow, p + vec3(r * .4, -r, 0.)); s += texture(uShadow, p + vec3(-r * .4, r, 0.)); return mix(s * .25, 1., edge);
}
vec3 tri(sampler2D t, vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.)); w /= w.x + w.y + w.z; return texture(t, p.zy).rgb * w.x + texture(t, p.xz).rgb * w.y + texture(t, p.xy).rgb * w.z; }
vec3 fogged(vec3 c, vec3 wp) {
  vec3 v = wp - uCam; float d = length(v); vec3 dir = v / max(d, .001); float low = exp(-max(0., wp.y) * .0022);
  float f = 1. - exp(-pow(d * uHaze.x * (.62 + .55 * low), uHaze.y)); vec3 h = sky(normalize(vec3(dir.x, max(dir.y, .015) * .55 + .01, dir.z)));
  return mix(c, h, sat(f));
}
/* base colour, normal, received shadow, corner shadow, world position */
vec3 lit(vec3 base, vec3 n, float sh, float ao, vec3 wp) {
  float nl = dot(n, uSun); vec3 v = normalize(uCam - wp); float fr = 1. - max(0., dot(n, v));
  vec3 q = tri(uNoise, wp * .035, n); float br = (q.r - .5) * .40 + (tri(uNoise, wp * .16, n).b - .5) * .20, e = nl + br * .8;
  float k = mix(smoothstep(-.22, .70, e), smoothstep(.04, .20, e), .55) * mix(.10, 1., sh);
  vec3 amb = mix(uBounce * .62, mix(uShade, uMid, .42) * 1.08, n.y * .5 + .5); vec3 c = base * mix(amb * mix(.55, 1., ao), uSunCol * 1.17, k * mix(.65, 1., ao)); c = mix(c, base * uBounce, (1. - k) * .12);
  c += uSunCol * pow(fr, 3.) * pow(max(0., dot(-v, uSun)), 2.) * .55 * sh; c *= 1. + br * .24; if (uNight > .01) { vec3 L = wp - uWho; float d = length(L); L /= max(d, .1); c += base * vec3(1., .86, .62) * smoothstep(.88, .985, dot(L, uFace)) * exp(-d * .0095) * max(0., .35 - .65 * dot(n, L)) * 1.2 * uNight; }
  float g = dot(c, vec3(.3, .55, .15)); return max(vec3(0.), mix(vec3(g), c, 1.10));
}
`,r1=`
uniform float uTime; uniform vec3 uCam, uWho; attribute vec4 aColor; attribute vec2 aFx;
varying vec3 vW, vN, vL; varying vec4 vC; varying vec2 vFx; varying vec3 vI;
`;function i1(e={}){return new nl({name:e.name??``,uniforms:{...X,...e.uniforms},defines:{...e.defines},side:e.side??0,transparent:e.transparent??!1,depthWrite:e.depthWrite??!0,depthTest:e.depthTest??!0,blending:e.blending??1,polygonOffset:!!e.offset,polygonOffsetFactor:e.offset??0,polygonOffsetUnits:(e.offset??0)*4,vertexShader:r1+(e.vhead??``)+`
      void main() {
        vec3 p = position, n = normal; vL = position; vC = aColor; vFx = aFx; mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vI = vec3(1.);
        #ifdef USE_INSTANCING_COLOR
          vI = instanceColor.rgb;
        #endif
        vec4 w = m * vec4(p, 1.); vN = normalize(mat3(m) * n);
        ${e.vert??``}
        vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:n1+(e.head??``)+`
      varying vec3 vW, vN, vL; varying vec4 vC; varying vec2 vFx; varying vec3 vI;
      void main() {
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 base = vC.rgb; float ao = vC.a, alpha = 1.;
        ${e.frag??`base *= vI;
  base *= .94 + .13 * tri(uNoise, vW * .5, n).b;
  vec3 c = lit(base, n, shadowAt(vW, n), ao, vW); vec3 v = normalize(uCam - vW), r = reflect(-v, n); float sp = max(0., dot(r, uSun));
  if (vFx.x > .9) c = base * (1.28 + uNight * .95);
  else if (vFx.x > .4) { c = mix(c, sky(r), .35 + .4 * pow(1. - max(0., dot(n, v)), 2.)); c += smoothstep(.93, .96, sp) * .7; }
  else if (vFx.x > .1) { c += (pow(sp, 16.) * .30 + smoothstep(.93, .95, sp) * .2) * uSunCol; if (vFx.x < .15) c = mix(c, vec3(1.42, .98, .50), uNight * .92); }
  else c += (pow(sp, 30.) * .10 + smoothstep(.965, .975, sp) * .20) * uSunCol * vFx.y;
`}
        gl_FragColor = vec4(fogged(c, vW), alpha);
      }`})}var a1=`
  base *= .94 + .13 * tri(uNoise, vW * .5, n).b;
  vec3 c = lit(base, n, shadowAt(vW, n), ao, vW); vec3 v = normalize(uCam - vW), r = reflect(-v, n); float sp = max(0., dot(r, uSun));
  if (vFx.x > .9) c = base * (1.28 + uNight * .95);
  else if (vFx.x > .4) { c = mix(c, sky(r), .35 + .4 * pow(1. - max(0., dot(n, v)), 2.)); c += smoothstep(.93, .96, sp) * .7; }
  else if (vFx.x > .1) { c += (pow(sp, 16.) * .30 + smoothstep(.93, .95, sp) * .2) * uSunCol; if (vFx.x < .15) c = mix(c, vec3(1.42, .98, .50), uNight * .92); }
  else c += (pow(sp, 30.) * .10 + smoothstep(.965, .975, sp) * .20) * uSunCol * vFx.y;
`;``+a1;var o1=e=>i1({name:`plane`,uniforms:{uTint:{value:v_(e)},uWear:{value:0}},head:`uniform vec3 uTint; uniform float uWear;
`,frag:`
  if (vFx.y > .9 && base.r > base.b * 2.2) base = uTint * (.72 + .30 * base.r); vec3 q0 = tri(uNoise, vL * .19 + .13, n), q1 = tri(uNoise, vL * .9, n);
  // stage one: scrapes down to bare metal. stage two and up: soot creeping back from the engine
  float scr = smoothstep(.80 - .20 * uWear, .84 - .20 * uWear, q1.g + (q0.r - .5) * .5) * step(.08, uWear) * step(vFx.x, .3); base = mix(base, vec3(.60, .60, .64), scr * .85);
  float soot = smoothstep(1.02 - uWear * .86, 1.22 - uWear * .86, q0.r * .8 + q1.b * .22 + .30 * smoothstep(1.5, -2.6, vL.z)); base = mix(base, vec3(.13, .11, .13), soot * .86);
  // sticking plasters, crossed, on the wing and the back
  if (uWear > .08 && n.y > .1) { vec2 a = (vL.xz - vec2(-3.05, -.45)) * mat2(.79, -.61, .61, .79), b = (vL.xz - vec2(.05, 2.25)) * mat2(.6, .8, -.8, .6); float pl = min(max(abs(a.x) - .95, abs(a.y) - .30), max(abs(a.y) - .95, abs(a.x) - .30)); if (uWear > .35) pl = min(pl, min(max(abs(b.x) - .62, abs(b.y) - .2), max(abs(b.y) - .62, abs(b.x) - .2))); if (pl < 0.) { base = mix(vec3(.97, .78, .60), vec3(.90, .62, .46), smoothstep(-.05, 0., pl)); float dt = length(fract(vL.xz * 4.5) - .5); base = mix(base, vec3(.78, .48, .36), step(dt, .14) * .6); } }
`+a1}),s1=new nl({vertexShader:`void main(){ vec4 w = vec4(position, 1.);
#ifdef USE_INSTANCING
w = instanceMatrix * w;
#endif
gl_Position = projectionMatrix * modelViewMatrix * w; }`,fragmentShader:`void main(){ gl_FragColor = vec4(1.); }`,side:2});x_(__.main);var c1=`modulepreload`,l1={},u1={},d1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},f1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return d1(l1,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?u1[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:c1,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete u1[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(u1[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},p1={glass:[.5,0],metal:[.25,0],gold:[.25,0],glow:[1,0],paint1:[0,1],paint2:[0,1],paint3:[0,1],window:[.12,0],hull:[0,.6],hullred:[0,.6]};function m1(e,t,n,r,i){let a=new Uint16Array(n*4),o=new Int8Array(n*4),s=new Uint8Array(n*2),c=i?new Uint32Array(r):new Uint16Array(r);for(let r=0;r<3;r++){let i=0;for(let o=0;o<n;o++)i=i+e[t+o]+(e[t+n+o]<<8)&65535,a[o*4+r]=i;t+=n*2}for(let r=0;r<4;r++){let i=0;for(let a=0;a<n;a++)i=i+e[t+a]&255,o[a*4+r]=i;t+=n}for(let r=0;r<2;r++){let i=0;for(let a=0;a<n;a++)i=i+e[t+a]&255,s[a*2+r]=i;t+=n}let l=0;for(let n=0;n<r;n++){let i=e[t+n]|e[t+r+n]<<8|e[t+r*2+n]<<16;l+=i&1?-(i+1)/2:i/2,c[n]=l}return[a,o,s,c,t+r*3]}var h1={};async function g1(e){let t=`./m/${e}.bin`,n=null;for(let e=0;e<3&&!n?.ok;e++)e&&await new Promise(t=>setTimeout(t,700*e)),n=await fetch(t).catch(()=>null);if(!n?.ok)throw Error(e+` did not load`);let r=await n.arrayBuffer(),i=new Uint8Array(r);if(i[0]!==31||i[1]!==139)return r;if(`DecompressionStream`in window)return new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer();let{gunzipSync:a}=await f1(async()=>{let{gunzipSync:e}=await import(`./fflate.module-CeMQ-ZwX.js`);return{gunzipSync:e}},[],import.meta.url),o=a(i);return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}async function _1(e,t=!1){let n=await g1(e),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a=4+r,o={};h1[e]=i;let s=i.kinds.map(e=>(m_[e]??[`#ff00ff`,`#ff00ff`]).map(e=>new K(e))),c=i.kinds.map(e=>p1[e]??[0,0]),l=a;for(let e of i.parts){let r=e.n,u,d,f,p=a+e.at,m;i.packed?[u,d,f,m,l]=m1(new Uint8Array(n),l,r,e.i,e.big):(u=new Uint16Array(n,p,r*4),p+=r*8,d=new Int8Array(n,p,r*4),p+=r*4,f=new Uint8Array(n,p,r*2),p+=r*2,p+=-(r*2)&3,m=e.big?new Uint32Array(n.slice(p,p+e.i*4)):new Uint16Array(n.slice(p,p+e.i*2)));let h=new Float32Array(r*3),g=new Int8Array(r*4),_=new Uint8Array(r*4),v=new Uint8Array(r*2);for(let n=0;n<r;n++){for(let t=0;t<3;t++)h[n*3+t]=e.lo[t]+u[n*4+t]/65535*e.size[t],g[n*4+t]=d[n*4+t];let r=d[n*4+3],i=f[n*2]/255;if(t)_[n*4]=f[n*2],_[n*4+1]=r*2;else{let[e,t]=s[r];_[n*4]=(e.r+(t.r-e.r)*i)*255,_[n*4+1]=(e.g+(t.g-e.g)*i)*255,_[n*4+2]=(e.b+(t.b-e.b)*i)*255,v[n*2]=c[r][0]*255,v[n*2+1]=c[r][1]*255}_[n*4+3]=f[n*2+1]}let y=new so;y.setAttribute(`position`,new _a(h,3)),y.setAttribute(`normal`,new _a(g,4,!0)),y.setAttribute(`aColor`,new _a(_,4,!0)),y.setAttribute(`aFx`,new _a(v,2,!0)),y.setIndex(new _a(m,1)),y.computeBoundingSphere(),y.computeBoundingBox(),o[e.name]={name:e.name,geo:y,pivot:new U(...e.pivot)}}return o}var v1=null,y1=()=>v1??=i1({name:`paint`,side:0});function b1(e,t=y1()){let n=new ni,r={};for(let i of Object.values(e)){let e=new ds(i.geo,t);e.position.copy(i.pivot),e.name=i.name,e.layers.enable(1),r[i.name]=e,n.add(e)}return{group:n,parts:r}}function x1(e,t,n=[0,0],r){let i=e.attributes.position,a=i.count,o=new Uint8Array(a*4),s=new Uint8Array(a*2),c=typeof t==`string`?new K(t):null;for(let e=0;e<a;e++){let a=i.getX(e),l=i.getY(e),u=i.getZ(e),d=c??t(a,l,u,e);o[e*4]=d.r*255,o[e*4+1]=d.g*255,o[e*4+2]=d.b*255,o[e*4+3]=(r?r(a,l,u):1)*255,s[e*2]=n[0]*255,s[e*2+1]=n[1]*255}return e.setAttribute(`aColor`,new _a(o,4,!0)),e.setAttribute(`aFx`,new _a(s,2,!0)),e}var S1=1.25,C1=65535,w1=2**-24,T1=Symbol(`SKIP_GENERATION`);function E1(e){return(e.index?e.index.count:e.attributes.position.count)/3}function e0(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function t0(e,t){let n=E1(e),r=t||e.drawRange,i=r.start/3,a=(r.start+r.count)/3,o=Math.max(0,i),s=Math.min(n,a)-o;return[{offset:Math.floor(o),count:Math.floor(s)}]}function n0(e,t){if(!e.groups||!e.groups.length)return t0(e,t);let n=[],r=new Set,i=t||e.drawRange,a=i.start/3,o=(i.start+i.count)/3;for(let t of e.groups){let e=t.start/3,n=(t.start+t.count)/3;r.add(Math.max(a,e)),r.add(Math.min(o,n))}let s=Array.from(r.values()).sort((e,t)=>e-t);for(let e=0;e<s.length-1;e++){let t=s[e],r=s[e+1];n.push({offset:Math.floor(t),count:Math.floor(r-t)})}return n}function r0(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0;for(let r=t*6,i=(t+n)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}function i0(e,t=null,n=null,r=null){let i=e.attributes.position,a=e.index?e.index.array:null,o=E1(e),s=i.normalized,c;t===null?(c=new Float32Array(o*6),n=0,r=o):(c=t,n||=0,r||=o);let l=i.array,u=i.offset||0,d=3;i.isInterleavedBufferAttribute&&(d=i.data.stride);let f=[`getX`,`getY`,`getZ`];for(let e=n;e<n+r;e++){let t=e*3,n=e*6,r=t+0,o=t+1,p=t+2;a&&(r=a[r],o=a[o],p=a[p]),s||(r=r*d+u,o=o*d+u,p=p*d+u);for(let e=0;e<3;e++){let t,a,u;s?(t=i[f[e]](r),a=i[f[e]](o),u=i[f[e]](p)):(t=l[r+e],a=l[o+e],u=l[p+e]);let d=t;a<d&&(d=a),u<d&&(d=u);let m=t;a>m&&(m=a),u>m&&(m=u);let h=(m-d)/2,g=e*2;c[n+g+0]=d+h,c[n+g+1]=h+(Math.abs(d)+h)*w1}}return c}function a0(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function o0(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function s0(e,t){t.set(e)}function c0(e,t,n){let r,i;for(let a=0;a<3;a++){let o=a+3;r=e[a],i=t[a],n[a]=r<i?r:i,r=e[o],i=t[o],n[o]=r>i?r:i}}function l0(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function u0(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}var d0=32,f0=(e,t)=>e.candidate-t.candidate,p0=Array(d0).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),m0=new Float32Array(6),h0=class{constructor(){this.boundingData=new Float32Array(6)}};function g0(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2;for(;;){for(;o<=s&&n[o*6+l]<c;)o++;for(;o<=s&&n[s*6+l]>=c;)s--;if(o<s){for(let e=0;e<3;e++){let n=t[o*3+e];t[o*3+e]=t[s*3+e],t[s*3+e]=n}for(let e=0;e<6;e++){let t=n[o*6+e];n[o*6+e]=n[s*6+e],n[s*6+e]=t}o++,s--}else return o}}function _0(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2;for(;;){for(;o<=s&&n[o*6+l]<c;)o++;for(;o<=s&&n[s*6+l]>=c;)s--;if(o<s){let t=e[o];e[o]=e[s],e[s]=t;for(let e=0;e<6;e++){let t=n[o*6+e];n[o*6+e]=n[s*6+e],n[s*6+e]=t}o++,s--}else return o}}function v0(e,t){return t[e+15]===65535}function y0(e,t){return t[e+6]}function b0(e,t){return t[e+14]}function x0(e){return e+8}function S0(e,t){return t[e+6]}function C0(e,t){return t[e+7]}function w0(e){return e}var T0,E0,ev,tv,nv=2**32;function rv(e){return`count`in e?1:1+rv(e.left)+rv(e.right)}function iv(e,t){let n=e/4,r=e/2,i=`count`in t,a=t.boundingData;for(let e=0;e<6;e++)T0[n+e]=a[e];if(i){if(t.buffer){let r=t.buffer;tv.set(new Uint8Array(r),e);for(let t=e,i=e+r.byteLength;t<i;t+=32)v0(t/2,ev)||(E0[t/4+6]+=n);return e+r.byteLength}{let i=t.offset,a=t.count;return E0[n+6]=i,ev[r+14]=a,ev[r+15]=C1,e+32}}{let r=t.left,i=t.right,a=t.splitAxis,o;if((o=iv(e+32,r))/4>nv)throw Error(`MeshBVH: Cannot store child pointer greater than 32 bits.`);return E0[n+6]=o/4,o=iv(o,i),E0[n+7]=a,o}}var av=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};av.prototype.setFromBox=(function(){let e=new U;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})(),(function(){let e=new av;return function(t,n){let r=t.points,i=t.satAxes,a=t.satBounds,o=n.points,s=n.satAxes,c=n.satBounds;for(let t=0;t<3;t++){let n=a[t],r=i[t];if(e.setFromPoints(r,o),n.isSeparated(e))return!1}for(let t=0;t<3;t++){let n=c[t],i=s[t];if(e.setFromPoints(i,r),n.isSeparated(e))return!1}}})();var ov=(function(){let e=new U,t=new U,n=new U;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),sv=(function(){let e=new V,t=new U,n=new U;return function(r,i,a,o){ov(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e,l;e=s<0?r.start:r.end,l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d)}}})(),cv=(function(){let e=new U,t=new U,n=new fo,r=new ud;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),lv=1e-15;function uv(e){return Math.abs(e)<lv}var dv=class extends wi{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new U),this.satBounds=[,,,,].fill().map(()=>new av),this.points=[this.a,this.b,this.c],this.sphere=new wa,this.plane=new fo,this.needsUpdate=!0}intersectsSphere(e){return cv(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};dv.prototype.closestPointToSegment=(function(){let e=new U,t=new U,n=new ud;return function(r,i=null,a=null){let{start:o,end:s}=r,c=this.points,l,u=1/0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),sv(n,r,e,t),(l=e.distanceToSquared(t))<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),(l=o.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),(l=s.distanceToSquared(e))<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),dv.prototype.intersectsTriangle=(function(){let e=new dv,t=[,,,],n=[,,,],r=new av,i=new av,a=new U,o=new U,s=new U,c=new U,l=new U,u=new ud,d=new ud,f=new ud,p=new U;function m(e,t,n){let r=e.points,i=0,a=-1;for(let e=0;e<3;e++){let{start:s,end:c}=u;s.copy(r[e]),c.copy(r[(e+1)%3]),u.delta(o);let l=uv(t.distanceToPoint(s));if(uv(t.normal.dot(o))&&l){n.copy(u),i=2;break}let d=t.intersectLine(u,p);if(!d&&l&&p.copy(s),(d||l)&&!uv(p.distanceTo(c))){if(i<=1)(i===1?n.start:n.end).copy(p),l&&(a=i);else if(i>=2){(a===1?n.start:n.end).copy(p),i=2;break}if(++i===2&&a===-1)break}}return i}return function(o,u=null,p=!1){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(e.copy(o),e.update(),o=e);let h=this.plane,g=o.plane;if(Math.abs(h.normal.dot(g.normal))>1-1e-10){let e=this.satBounds,s=this.satAxes;n[0]=o.a,n[1]=o.b,n[2]=o.c;for(let t=0;t<4;t++){let i=e[t],a=s[t];if(r.setFromPoints(a,n),i.isSeparated(r))return!1}let c=o.satBounds,l=o.satAxes;t[0]=this.a,t[1]=this.b,t[2]=this.c;for(let e=0;e<4;e++){let n=c[e],i=l[e];if(r.setFromPoints(i,t),n.isSeparated(r))return!1}for(let e=0;e<4;e++){let o=s[e];for(let e=0;e<4;e++){let s=l[e];if(a.crossVectors(o,s),r.setFromPoints(a,t),i.setFromPoints(a,n),r.isSeparated(i))return!1}}return u&&(p||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),u.start.set(0,0,0),u.end.set(0,0,0)),!0}{let e=m(this,g,d);if(e===1&&o.containsPoint(d.end))return u&&(u.start.copy(d.end),u.end.copy(d.end)),!0;if(e!==2)return!1;let t=m(o,h,f);if(t===1&&this.containsPoint(f.end))return u&&(u.start.copy(f.end),u.end.copy(f.end)),!0;if(t!==2)return!1;if(d.delta(s),f.delta(c),s.dot(c)<0){let e=f.start;f.start=f.end,f.end=e}let n=d.start.dot(s),r=d.end.dot(s),i=f.start.dot(s),a=f.end.dot(s);return n!==a&&i!==r&&r<i==n<a?!1:(u&&(l.subVectors(d.start,f.start),l.dot(s)>0?u.start.copy(d.start):u.start.copy(f.start),l.subVectors(d.end,f.end),l.dot(s)<0?u.end.copy(d.end):u.end.copy(f.end)),!0)}}})(),dv.prototype.distanceToPoint=(function(){let e=new U;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),dv.prototype.distanceToTriangle=(function(){let e=new U,t=new U,n=[`a`,`b`,`c`],r=new ud,i=new ud;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),(r=c.distanceToSquared(e))<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),(r=u.distanceToSquared(e))<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),sv(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var fv=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new U,this.max=new U,this.matrix=new G,this.invMatrix=new G,this.points=Array(8).fill().map(()=>new U),this.satAxes=[,,,].fill().map(()=>new U),this.satBounds=[,,,].fill().map(()=>new av),this.alignedSatBounds=[,,,].fill().map(()=>new av),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};fv.prototype.update=function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[+i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1},fv.prototype.intersectsBox=(function(){let e=new av;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),fv.prototype.intersectsTriangle=(function(){let e=new dv,t=[,,,],n=new av,r=new av,i=new U;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),fv.prototype.closestPointToPoint=function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t},fv.prototype.distanceToPoint=(function(){let e=new U;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),fv.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=Array(12).fill().map(()=>new ud),n=Array(12).fill().map(()=>new ud),r=new U,i=new U;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.closestPointToPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[_],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[_],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){sv(a,n[e],r,i);let t=r.distanceToSquared(i);if(t<p&&(p=t,s&&s.copy(r),c&&c.copy(i),t<l))return Math.sqrt(t)}}return Math.sqrt(p)}})();var pv=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}},mv=new class extends pv{constructor(){super(()=>new dv)}},hv=new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},gv,_v,vv=[],yv=new pv(()=>new Ti);function bv(e,t,n,r,i,a){gv=yv.getPrimitive(),_v=yv.getPrimitive(),vv.push(gv,_v),hv.setBuffer(e._roots[t]);let o=xv(0,e.geometry,n,r,i,a);hv.clearBuffer(),yv.releasePrimitive(gv),yv.releasePrimitive(_v),vv.pop(),vv.pop();let s=vv.length;return s>0&&(_v=vv[s-1],gv=vv[s-2]),o}function xv(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=hv,u=e*2;if(v0(u,c)){let t=y0(e,l),n=b0(u,c);return a0(w0(e),s,gv),r(t,n,!1,o,a+e,gv)}{let u=x0(e),d=S0(e,l),f=u,p=d,m,h,g,_;if(i&&(g=gv,_=_v,a0(w0(f),s,g),a0(w0(p),s,_),m=i(g),(h=i(_))<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=gv,a0(w0(f),s,g));let v=v0(f*2,c),y=n(g,v,m,o+1,a+f),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f,g)}else b=y&&xv(f,t,n,r,i,a,o+1);if(b)return!0;_=_v,a0(w0(p),s,_);let x=v0(p*2,c),S=n(_,x,h,o+1,a+p),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p,_)}else C=S&&xv(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=hv,r=e*2;for(;!v0(r,t);)e=x0(e),r=e*2;return y0(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=hv,r=e*2;for(;!v0(r,t);)e=S0(e,n),r=e*2;return y0(e,n)+b0(r,t)}}}var Sv=new U,Cv=new U;function wv(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(Sv.copy(t).clamp(e.min,e.max),Sv.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,Sv);let r=t.distanceToSquared(Sv);return r<s&&(Cv.copy(Sv),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(Cv):n.point=Cv.clone(),n.distance=l,n.faceIndex=c,n}var Tv=!0,Ev=new U,ey=new U,ty=new U,ny=new V,ry=new V,iy=new V,ay=new U,oy=new U,sy=new U,cy=new U;function ly(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,d=e.index;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:f,normal:p,uv:m,uv1:h}=e.attributes,g=function(e,t,n,r,i,a,o,s,c,l,u){Ev.fromBufferAttribute(t,a),ey.fromBufferAttribute(t,o),ty.fromBufferAttribute(t,s);let d=function(e,t,n,r,i,a,o,s){if((a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i))===null)return null;let c=e.origin.distanceTo(i);return c<o||c>s?null:{distance:c,point:i.clone()}}(e,Ev,ey,ty,cy,c,l,u);if(d){let t=new U;wi.getBarycoord(cy,Ev,ey,ty,t),r&&(ny.fromBufferAttribute(r,a),ry.fromBufferAttribute(r,o),iy.fromBufferAttribute(r,s),d.uv=wi.getInterpolation(cy,Ev,ey,ty,ny,ry,iy,new V)),i&&(ny.fromBufferAttribute(i,a),ry.fromBufferAttribute(i,o),iy.fromBufferAttribute(i,s),d.uv1=wi.getInterpolation(cy,Ev,ey,ty,ny,ry,iy,new V)),n&&(ay.fromBufferAttribute(n,a),oy.fromBufferAttribute(n,o),sy.fromBufferAttribute(n,s),d.normal=wi.getInterpolation(cy,Ev,ey,ty,ay,oy,sy,new U),d.normal.dot(e.direction)>0&&d.normal.multiplyScalar(-1));let c={a,b:o,c:s,normal:new U,materialIndex:0};wi.getNormal(Ev,ey,ty,c.normal),d.face=c,d.faceIndex=a,Tv&&(d.barycoord=t)}return d}(n,f,p,m,h,c,l,u,t,a,o);return g?(g.faceIndex=r,i&&i.push(g),g):null}function uy(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}function dy(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,uy(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function fy(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(s[l+15]===65535){let t=o[e+6],n=s[l+14],a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=e+8,i=o[e+6],s=r+n,l=i+n,u=a,f=!1,p=!1;t?u||=(f=t.has(s),p=t.has(l),!f&&!p):(f=!0,p=!0);let m=u||f,h=u||p,g=!1;m&&(g=d(r,n,u));let _=!1;h&&(_=d(i,n,u));let v=g||_;if(v)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return v}}}function py(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function my(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),uy(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function hy(e,t,n,r,i,a,o){hv.setBuffer(e._roots[t]),gy(0,e,n,r,i,a,o),hv.clearBuffer()}function gy(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=hv,u=e*2;if(v0(u,c)){let s=y0(e,l),d=b0(u,c),{geometry:f,_indirectBuffer:p}=t;for(let e=s,t=s+d;e<t;e++)ly(f,n,r,e,i,a,o)}else{let c=x0(e);py(c,s,r,a,o)&&gy(c,t,n,r,i,a,o);let u=S0(e,l);py(u,s,r,a,o)&&gy(u,t,n,r,i,a,o)}}var _y=[`x`,`y`,`z`];function vy(e,t,n,r,i,a){hv.setBuffer(e._roots[t]);let o=yy(0,e,n,r,i,a);return hv.clearBuffer(),o}function yy(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=hv,l=e*2;if(v0(l,s))return function(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;(r=ly(s,t,n,e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}(t,n,r,y0(e,c),b0(l,s),i,a);{let s=C0(e,c),l=_y[s],u=r.direction[l]>=0,d,f;u?(d=x0(e),f=S0(e,c)):(d=S0(e,c),f=x0(e));let p=py(d,o,r,i,a)?yy(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=py(f,o,r,i,a)?yy(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var by=new Ti,xy=new dv,Sy=new dv,Cy=new G,wy=new fv,Ty=new fv;function Ey(e,t,n,r){hv.setBuffer(e._roots[t]);let i=e2(0,e,n,r);return hv.clearBuffer(),i}function e2(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=hv,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),wy.set(n.boundingBox.min,n.boundingBox.max,r),i=wy),v0(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=y0(e,s),m=b0(c,o);if(Cy.copy(r).invert(),n.boundsTree)return a0(w0(e),a,Ty),Ty.matrix.copy(Cy),Ty.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Ty.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(uy(Sy,t,l,u),Sy.needsUpdate=!0,e.intersectsTriangle(Sy))return!0;return!1}});for(let e=p*3,t=(m+p)*3;e<t;e+=3){uy(xy,e,l,u),xy.a.applyMatrix4(Cy),xy.b.applyMatrix4(Cy),xy.c.applyMatrix4(Cy),xy.needsUpdate=!0;for(let e=0,t=d.count;e<t;e+=3)if(uy(Sy,e,d,f),Sy.needsUpdate=!0,xy.intersectsTriangle(Sy))return!0}}else{let o=e+8,c=s[e+6];return a0(w0(o),a,by),!!(i.intersectsBox(by)&&e2(o,t,n,r,i)||(a0(w0(c),a,by),i.intersectsBox(by)&&e2(c,t,n,r,i)))}}var t2=new G,n2=new fv,r2=new fv,i2=new U,a2=new U,o2=new U,s2=new U;function c2(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),n2.set(t.boundingBox.min,t.boundingBox.max,n),n2.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=mv.getPrimitive(),p=mv.getPrimitive(),m=i2,h=a2,g=null,_=null;i&&(g=o2,_=s2);let v=1/0,y=null,b=null;return t2.copy(n).invert(),r2.matrix.copy(t2),e.shapecast({boundsTraverseOrder:e=>n2.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(r2.min.copy(e.min),r2.max.copy(e.max),r2.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>r2.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){uy(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){uy(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=E1(t);for(let t=0,o=i;t<o;t++){uy(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){uy(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),mv.releasePrimitive(f),mv.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(t2),h.applyMatrix4(t2),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function l2(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(s[u+15]===65535){let t=o[n+6],a=s[u+14],l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=n+8,r=o[n+6],i=e+a,s=r+a,u=l,f=!1,p=!1;t?u||=(f=t.has(i),p=t.has(s),!f&&!p):(f=!0,p=!0);let m=u||f,h=u||p,g=!1;m&&(g=d(e,a,u));let _=!1;h&&(_=d(r,a,u));let v=g||_;if(v)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return v}}}function u2(e,t,n,r,i,a,o){hv.setBuffer(e._roots[t]),d2(0,e,n,r,i,a,o),hv.clearBuffer()}function d2(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=hv,u=e*2;if(v0(u,c)){let s=y0(e,l),d=b0(u,c),{geometry:f,_indirectBuffer:p}=t;for(let e=s,t=s+d;e<t;e++)ly(f,n,r,p?p[e]:e,i,a,o)}else{let c=x0(e);py(c,s,r,a,o)&&d2(c,t,n,r,i,a,o);let u=S0(e,l);py(u,s,r,a,o)&&d2(u,t,n,r,i,a,o)}}var f2=[`x`,`y`,`z`];function p2(e,t,n,r,i,a){hv.setBuffer(e._roots[t]);let o=m2(0,e,n,r,i,a);return hv.clearBuffer(),o}function m2(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=hv,l=e*2;if(v0(l,s))return function(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;(r=ly(s,t,n,c?c[e]:e,null,a,o))&&r.distance<l&&(u=r,l=r.distance)}return u}(t,n,r,y0(e,c),b0(l,s),i,a);{let s=C0(e,c),l=f2[s],u=r.direction[l]>=0,d,f;u?(d=x0(e),f=S0(e,c)):(d=S0(e,c),f=x0(e));let p=py(d,o,r,i,a)?m2(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=py(f,o,r,i,a)?m2(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}var h2=new Ti,g2=new dv,_2=new dv,v2=new G,y2=new fv,b2=new fv;function x2(e,t,n,r){hv.setBuffer(e._roots[t]);let i=S2(0,e,n,r);return hv.clearBuffer(),i}function S2(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=hv,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),y2.set(n.boundingBox.min,n.boundingBox.max,r),i=y2),v0(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=y0(e,s),m=b0(c,o);if(v2.copy(r).invert(),n.boundsTree)return a0(w0(e),a,b2),b2.matrix.copy(v2),b2.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>b2.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(uy(_2,3*t.resolveTriangleIndex(n),l,u),_2.needsUpdate=!0,e.intersectsTriangle(_2))return!0;return!1}});for(let e=p,n=m+p;e<n;e++){uy(g2,3*t.resolveTriangleIndex(e),l,u),g2.a.applyMatrix4(v2),g2.b.applyMatrix4(v2),g2.c.applyMatrix4(v2),g2.needsUpdate=!0;for(let e=0,t=d.count;e<t;e+=3)if(uy(_2,e,d,f),_2.needsUpdate=!0,g2.intersectsTriangle(_2))return!0}}else{let o=e+8,c=s[e+6];return a0(w0(o),a,h2),!!(i.intersectsBox(h2)&&S2(o,t,n,r,i)||(a0(w0(c),a,h2),i.intersectsBox(h2)&&S2(c,t,n,r,i)))}}var C2=new G,w2=new fv,T2=new fv,E2=new U,e4=new U,t4=new U,n4=new U;function r4(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),w2.set(t.boundingBox.min,t.boundingBox.max,n),w2.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=mv.getPrimitive(),p=mv.getPrimitive(),m=E2,h=e4,g=null,_=null;i&&(g=t4,_=n4);let v=1/0,y=null,b=null;return C2.copy(n).invert(),T2.matrix.copy(C2),e.shapecast({boundsTraverseOrder:e=>w2.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(T2.min.copy(e.min),T2.max.copy(e.max),T2.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>T2.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);uy(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);uy(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=E1(t);for(let t=0,s=o;t<s;t++){uy(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);uy(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),mv.releasePrimitive(f),mv.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(C2),h.applyMatrix4(C2),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}var i4=new hv.constructor,a4=new hv.constructor,o4=new pv(()=>new Ti),s4=new Ti,c4=new Ti,l4=new Ti,u4=new Ti,d4=!1;function f4(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=a4,f=i4):(d=i4,f=a4);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=v0(y,h),S=v0(b,v),C=!1;if(S&&x)C=u?i(y0(t,_),b0(t*2,v),y0(e,m),b0(e*2,h),c,o+t,s,a+e):i(y0(e,m),b0(e*2,h),y0(t,_),b0(t*2,v),s,a+e,c,o+t);else if(S){let l=o4.getPrimitive();a0(w0(t),g,l),l.applyMatrix4(n);let d=x0(e),f=S0(e,m);a0(w0(d),p,s4),a0(w0(f),p,c4);let h=l.intersectsBox(s4),_=l.intersectsBox(c4);C=h&&f4(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&f4(t,f,r,n,i,o,a,c,s+1,l,!u),o4.releasePrimitive(l)}else{let d=x0(t),f=S0(t,_);a0(w0(d),g,l4),a0(w0(f),g,u4);let h=l.intersectsBox(l4),v=l.intersectsBox(u4);if(h&&v)C=f4(e,d,n,r,i,a,o,s,c+1,l,u)||f4(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=f4(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=o4.getPrimitive();t.copy(l4).applyMatrix4(n);let l=x0(e),f=S0(e,m);a0(w0(l),p,s4),a0(w0(f),p,c4);let h=t.intersectsBox(s4),g=t.intersectsBox(c4);C=h&&f4(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&f4(d,f,r,n,i,o,a,c,s+1,t,!u),o4.releasePrimitive(t)}}else if(v){if(x)C=f4(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=o4.getPrimitive();t.copy(u4).applyMatrix4(n);let l=x0(e),d=S0(e,m);a0(w0(l),p,s4),a0(w0(d),p,c4);let h=t.intersectsBox(s4),g=t.intersectsBox(c4);C=h&&f4(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&f4(f,d,r,n,i,o,a,c,s+1,t,!u),o4.releasePrimitive(t)}}}return C}var p4=new fv,m4=new Ti,h4={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},g4=class e{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex();return t.cloneBuffers?{roots:r.map(e=>e.slice()),index:a?a.array.slice():null,indirectBuffer:i?i.slice():null}:{roots:r,index:a?a.array:null,indirectBuffer:i}}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t,s=new e(n,{...r,[T1]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new _a(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`MeshBVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.`);if((t=Object.assign({...h4,[T1]:!1},t)).useSharedArrayBuffer&&typeof SharedArrayBuffer>`u`)throw Error(`MeshBVH: SharedArrayBuffer is not available.`);this.geometry=e,this._roots=null,this._indirectBuffer=null,t[T1]||(function(e,t){let n=e.geometry;t.indirect&&(e._indirectBuffer=function(e,t){let n=(e.index?e.index.count:e.attributes.position.count)/3,r=n>2**16,i=r?4:2,a=t?new SharedArrayBuffer(n*i):new ArrayBuffer(n*i),o=r?new Uint32Array(a):new Uint16Array(a);for(let e=0,t=o.length;e<t;e++)o[e]=e;return o}(n,t.useSharedArrayBuffer),function(e,t){let n=E1(e),r=n0(e,t).sort((e,t)=>e.offset-t.offset),i=r[r.length-1];i.count=Math.min(n-i.offset,i.count);let a=0;return r.forEach(({count:e})=>a+=e),n!==a}(n,t.range)&&!t.verbose&&console.warn(`MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.`)),e._indirectBuffer||function(e,t){if(!e.index){let n=e.attributes.position.count,r=e0(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new _a(r,1));for(let e=0;e<n;e++)r[e]=e}}(n,t);let r=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,i=i0(n);e._roots=(t.indirect?t0(n,t.range):n0(n,t.range)).map(n=>{let a=function(e,t,n,r,i){let{maxDepth:a,verbose:o,maxLeafTris:s,strategy:c,onProgress:l,indirect:u}=i,d=e._indirectBuffer,f=e.geometry,p=f.index?f.index.array:null,m=u?_0:g0,h=E1(f),g=new Float32Array(6),_=!1,v=new h0;return r0(t,n,r,v.boundingData,g),b(v,n,r,g),v;function y(e){l&&l(e/h)}function b(e,n,r,i=null,l=0){if(!_&&l>=a&&(_=!0,o&&(console.warn(`MeshBVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),r<=s||l>=a)return y(n+r),e.offset=n,e.count=r,e;let u=function(e,t,n,r,i,a){let o=-1,s=0;if(a===0)(o=o0(t))!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)(o=o0(e))!==-1&&(s=function(e,t,n,r){let i=0;for(let a=t,o=t+n;a<o;a++)i+=e[a*6+r*2];return i/n}(n,r,i,o));else if(a===2){let a=u0(e),c=S1*i,l=r*6,u=(r+i)*6;for(let e=0;e<3;e++){let r=t[e],d=(t[e+3]-r)/d0;if(i<d0/4){let t=[...p0];t.length=i;let r=0;for(let i=l;i<u;i+=6,r++){let a=t[r];a.candidate=n[i+2*e],a.count=0;let{bounds:o,leftCacheBounds:s,rightCacheBounds:c}=a;for(let e=0;e<3;e++)c[e]=1/0,c[e+3]=-1/0,s[e]=1/0,s[e+3]=-1/0,o[e]=1/0,o[e+3]=-1/0;l0(i,n,o)}t.sort(f0);let d=i;for(let e=0;e<d;e++){let n=t[e];for(;e+1<d&&t[e+1].candidate===n.candidate;)t.splice(e+1,1),d--}for(let r=l;r<u;r+=6){let i=n[r+2*e];for(let e=0;e<d;e++){let a=t[e];i>=a.candidate?l0(r,n,a.rightCacheBounds):(l0(r,n,a.leftCacheBounds),a.count++)}}for(let n=0;n<d;n++){let r=t[n],l=r.count,u=i-r.count,d=r.leftCacheBounds,f=r.rightCacheBounds,p=0;l!==0&&(p=u0(d)/a);let m=0;u!==0&&(m=u0(f)/a);let h=1+S1*(p*l+m*u);h<c&&(o=e,c=h,s=r.candidate)}}else{for(let e=0;e<d0;e++){let t=p0[e];t.count=0,t.candidate=r+d+e*d;let n=t.bounds;for(let e=0;e<3;e++)n[e]=1/0,n[e+3]=-1/0}for(let t=l;t<u;t+=6){let i=~~((n[t+2*e]-r)/d);i>=d0&&(i=31);let a=p0[i];a.count++,l0(t,n,a.bounds)}let t=p0[31];s0(t.bounds,t.rightCacheBounds);for(let e=30;e>=0;e--){let t=p0[e],n=p0[e+1];c0(t.bounds,n.rightCacheBounds,t.rightCacheBounds)}let f=0;for(let t=0;t<31;t++){let n=p0[t],r=n.count,l=n.bounds,u=p0[t+1].rightCacheBounds;r!==0&&(f===0?s0(l,m0):c0(l,m0,m0)),f+=r;let d=0,p=0;f!==0&&(d=u0(m0)/a);let m=i-f;m!==0&&(p=u0(u)/a);let h=1+S1*(d*f+p*m);h<c&&(o=e,c=h,s=n.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}(e.boundingData,i,t,n,r,c);if(u.axis===-1)return y(n+r),e.offset=n,e.count=r,e;let h=m(d,p,t,n,r,u);if(h===n||h===n+r)y(n+r),e.offset=n,e.count=r;else{e.splitAxis=u.axis;let i=new h0,a=h-n;e.left=i,r0(t,n,a,i.boundingData,g),b(i,n,a,g,l+1);let o=new h0,s=r-a;e.right=o,r0(t,h,s,o.boundingData,g),b(o,h,s,g,l+1)}return e}}(e,i,n.offset,n.count,t),o=rv(a),s=new r(32*o);return T0=new Float32Array(s),E0=new Uint32Array(s),ev=new Uint16Array(s),tv=new Uint8Array(s),iv(0,a),s})}(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new Ti))),this.resolveTriangleIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e}refit(e=null){return(this.indirect?l2:fy)(this,e)}traverse(e,t=0){let n=this._roots[t],r=new Uint32Array(n),i=new Uint16Array(n);a(0);function a(t,o=0){let s=t*2,c=i[s+15]===C1;if(c){let a=r[t+6],l=i[s+14];e(o,c,new Float32Array(n,t*4,6),a,l)}else{let i=t+8,s=r[t+6],l=r[t+7];e(o,c,new Float32Array(n,t*4,6),l)||(a(i,o+1),a(s,o+1))}}}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=this.geometry,o=[],s=t.isMaterial,c=Array.isArray(t),l=a.groups,u=s?t.side:t,d=this.indirect?u2:hy;for(let a=0,s=i.length;a<s;a++){let i=c?t[l[a].materialIndex].side:u,s=o.length;if(d(this,a,i,e,o,n,r),c){let e=l[a].materialIndex;for(let t=s,n=o.length;t<n;t++)o[t].face.materialIndex=e}}return o}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=this.geometry,o=t.isMaterial,s=Array.isArray(t),c=null,l=a.groups,u=o?t.side:t,d=this.indirect?p2:vy;for(let a=0,o=i.length;a<o;a++){let i=s?t[l[a].materialIndex].side:u,o=d(this,a,i,e,n,r);o!=null&&(c==null||o.distance<c.distance)&&(c=o,s&&(o.face.materialIndex=l[a].materialIndex))}return c}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?x2:Ey;for(let a=0,o=r.length;a<o&&!(n=i(this,a,e,t));a++);return n}shapecast(e){let t=mv.getPrimitive(),n=this.indirect?my:dy,{boundsTraverseOrder:r,intersectsBounds:i,intersectsRange:a,intersectsTriangle:o}=e;if(a&&o){let e=a;a=(r,i,a,s,c)=>e(r,i,a,s,c)?!0:n(r,i,this,o,a,s,t)}else a||=o?(e,r,i,a)=>n(e,r,this,o,i,a,t):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(s=bv(this,e,i,a,r,c))break;c+=t.byteLength}return mv.releasePrimitive(t),s}bvhcast(e,t,n){let{intersectsRanges:r,intersectsTriangles:i}=n,a=mv.getPrimitive(),o=this.geometry.index,s=this.geometry.attributes.position,c=this.indirect?e=>{let t=this.resolveTriangleIndex(e);uy(a,t*3,o,s)}:e=>{uy(a,e*3,o,s)},l=mv.getPrimitive(),u=e.geometry.index,d=e.geometry.attributes.position,f=e.indirect?t=>{let n=e.resolveTriangleIndex(t);uy(l,n*3,u,d)}:e=>{uy(l,e*3,u,d)};if(i){let e=(e,n,r,o,s,u,d,p)=>{for(let m=r,h=r+o;m<h;m++){f(m),l.a.applyMatrix4(t),l.b.applyMatrix4(t),l.c.applyMatrix4(t),l.needsUpdate=!0;for(let t=e,r=e+n;t<r;t++)if(c(t),a.needsUpdate=!0,i(a,l,t,m,s,u,d,p))return!0}return!1};if(r){let t=r;r=function(n,r,i,a,o,s,c,l){return t(n,r,i,a,o,s,c,l)?!0:e(n,r,i,a,o,s,c,l)}}else r=e}return function(e,t,n,r){if(d4)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);d4=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new G().copy(n).invert();for(let e=0,t=i.length;e<t;e++){i4.setBuffer(i[e]),c=0;let t=o4.getPrimitive();a0(w0(0),i4.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(a4.setBuffer(a[e]),o=f4(0,0,n,l,r,s,c,0,0,t),a4.clearBuffer(),c+=a[e].length,!o);e++);if(o4.releasePrimitive(t),i4.clearBuffer(),s+=i[e].length,o)break}return d4=!1,o}(this,e,t,r)}intersectsBox(e,t){return p4.set(e.min,e.max,t),p4.needsUpdate=!0,this.shapecast({intersectsBounds:e=>p4.intersectsBox(e),intersectsTriangle:e=>p4.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?r4:c2)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return wv(this,e,t,n,r)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{a0(0,new Float32Array(t),m4),e.union(m4)}),e}},_4=`https://tanmaygautam19-arch.github.io/portfolio/#/`,v4=[{id:`uiux`,title:`UI/UX Design`,sub:`Apps and screens`,cat:`Category`,pic:`m-pulse`},{id:`uxr`,title:`UX Research`,sub:`Studies with real people and portals`,cat:`Category`,pic:`m-eyes`},{id:`toy`,title:`Toy Design`,sub:`Things to play with`,cat:`Category`,pic:`castle-hero`},{id:`pack`,title:`Packaging Design`,sub:`Boxes and brands`,cat:`Category`,pic:`midori-truck`},{id:`prod`,title:`Product Design`,sub:`Objects that were built`,cat:`Category`,pic:`fit-cover`},{id:`form`,title:`Form Exploration`,sub:`Shapes in clay`,cat:`Category`,pic:`ctrl-hand`},{id:`comm`,title:`Design Communication`,sub:`Explaining with stories`,cat:`Category`,pic:`comic-cover`}],y4={uiux:[`#0f9488`,`<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.4h3"/>`],uxr:[`#6a55d0`,`<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5.5 5.5"/>`],toy:[`#dc2f68`,`<path d="M3 10h18v10H3zM6 10V6h4v4M14 10V6h4v4"/>`],pack:[`#3f8f2c`,`<path d="M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9"/>`],prod:[`#1b63c9`,`<path d="M3 16.5L16.500 3 21 7.500 7.500 21zM7 12.500l2 2M10.500 9l2.500 2.500M14 5.500l2 2"/>`],form:[`#ad4c24`,`<path d="M4 21v-8a8 8 0 0 1 16 0v8h-5v-8a3 3 0 0 0-6 0v8z"/>`],comm:[`#b87800`,`<path d="M3 4h18v12h-9l-5 5v-5H3z"/>`]},b4=[{id:`pulse`,title:`Pulse`,sub:`Nutrition and Fitness Tracking App`,cat:`uiux`,pic:`m-pulse`},{id:`tether`,title:`Tether`,sub:`Family Safety and Location Sharing App`,cat:`uiux`,pic:`m-tether`},{id:`fir`,title:`Heuristic Evaluation`,sub:`Police Complaint Portals of Three States`,cat:`uxr`,pic:`m-fir`},{id:`eyes`,title:`Eye Tracking Study`,sub:`Skincare Packaging: Brand and Ingredients`,cat:`uxr`,pic:`m-eyes`},{id:`castle`,title:`Shifting Castle`,sub:`Two Player Maze Board Game`,cat:`toy`,pic:`castle-hero`},{id:`midori`,title:`Midori`,sub:`Guava Packaging and Brand Design`,cat:`pack`,pic:`midori-truck`},{id:`adaptfit`,title:`AdaptFit`,sub:`Modular Wrist and Forearm Orthosis`,cat:`prod`,pic:`fit-cover`},{id:`lamp`,title:`Edo Japan Lamp`,sub:`Torii Gate Lamp`,cat:`prod`,pic:`lamp-lit`},{id:`poshak`,title:`Poshak Chakra`,sub:`Seasonal Nutrition Calendar`,cat:`prod`,pic:`poshak-open`},{id:`controller`,title:`Game Controller`,sub:`Form Study in Clay`,cat:`form`,pic:`ctrl-hand`},{id:`comic`,title:`Automobile Comic`,sub:`Car Servicing Explained as a Story`,cat:`comm`,pic:`comic-cover`}],x4=[{id:`home`,title:`Tanmay Gautam`,sub:`Product designer, IIT Roorkee`,cat:`Home`,pic:`me-suit`},{id:`contact`,title:`Contact`,sub:`tanmay_g@design.iitr.ac.in`,cat:`Contact`,pic:`me-suit`},{id:`back`,title:`Main Map`,sub:`Fly through`,cat:`Portal`,pic:``},{id:`race`,title:`Ring Race`,sub:`Fly through every ring, fast`,cat:`For fun`,pic:``},{id:`pop`,title:`Balloon Park`,sub:`Pop as many as you can in 40 seconds`,cat:`For fun`,pic:``},{id:`fire`,title:`Volcano`,sub:`Fly over the crater to be shot up`,cat:`For fun`,pic:``},{id:`duck`,title:`Duck Lagoon`,sub:`It is a very large duck`,cat:`For fun`,pic:``}],S4=Object.fromEntries([...v4,...b4,...x4].map(e=>[e.id,e])),C4={pulse:{line:`Log a mess or home cooked meal by voice, photo or menu, and get a calorie range that is honest about guesses.`,made:[[`Method`,`24 interviews, 6 usability tests`],[`Output`,`Live app, report, presentation`]]},tether:{line:`Tells parents when a child arrives, and shows the child exactly what is shared.`,made:[[`Method`,`Redesign of my earlier web app`],[`Output`,`Interactive concept, sample data`]]},fir:{line:`We tried to report a stolen wallet in Uttar Pradesh, Haryana and Uttarakhand. Only Haryana's portal let us complete the task.`,made:[[`Method`,`Task walkthrough, heuristic analysis`],[`Output`,`Audit deck`]]},eyes:{line:`What 13 people looked at on 10 skincare packs, measured with a Tobii eye tracker.`,made:[[`Method`,`Tobii Pro Lab, Python, Excel`],[`Output`,`Heatmaps, study report`]]},castle:{line:`One player walks the maze to the treasure. The other turns its walls with geared knobs.`,made:[[`Made`,`CAD model, gear mechanism, 14 parts`],[`For`,`2 players, ages 8 to 12`]]},midori:{line:`A guava box that folds from one sheet into the small Japanese truck that carried the fruit.`,made:[[`Made`,`Dieline, folded fruit cups, brand graphics`],[`Holds`,`5 to 6 medium guavas`]]},adaptfit:{line:`A 3D printed arm support that changes size by sliding and swapping parts, with no scan and no new print for every arm.`,made:[[`Made`,`3D printed parts, Velcro straps`],[`Process`,`Sketches, Fusion 360 model, 3D printing`]]},lamp:{line:`Edo period culture translated into a lamp. The light sits where the path through the gate would continue.`,made:[[`Made`,`Frame, stone and moss base, translucent sheet`],[`Process`,`Research, moodboard, material tests`]]},poshak:{line:`Ayurveda's seasonal diet, Ritu Charya, as a wall calendar with recipes and nutrition values.`,made:[[`Made`,`Six pull out panels, two months each`],[`Process`,`Research, system mapping, visual design`]]},controller:{line:`A two hand controller shaped after spaceship cockpit yokes.`,made:[[`Made`,`Thermocol core, clay, acrylic, paint`],[`Process`,`Silhouettes, grip study, clay model`]]},comic:{line:`Workshop visits turned into a comic, with the car as the narrator.`,made:[[`Made`,`Illustrated panels over workshop photos`],[`Process`,`Field visit, analysis, storytelling`]]}},w4=(e,t,n,r,i,a,o)=>({id:e,land:t,at:n,turn:r,size:i,theme:a,kind:o}),T4=(e,t,n,r,i=`main`)=>w4(``,e,t,n,r,i,`bare`),E4=(e,t)=>Math.atan2(-e,-t),e3=(e,t,n)=>w4(e,e,t,E4(t[0],t[2]),1.3,n,`cat`),t3={key:`main`,edge:2900,duck:[330,210,640],start:{p:[110,372,560],d:[-.12,0,-1]},isles:[w4(`home`,`h1`,[0,250,0],.3,1.2,`main`,`home`),e3(`uiux`,[-640,330,-960],`uiux`),e3(`uxr`,[780,300,-1120],`uxr`),e3(`prod`,[1440,360,-170],`prod`),e3(`form`,[920,350,1150],`form`),e3(`pack`,[-540,74,1350],`pack`),e3(`toy`,[-1300,260,420],`toy`),e3(`comm`,[-1720,400,-640],`comm`),{...e3(`contact`,[90,330,-1980],`main`),land:`mail`,kind:`contact`},w4(`race`,`s4`,[1950,0,820],-1.8,1.4,`fun`,`fun`),w4(`pop`,`c1`,[-1660,330,1400],2.6,1.2,`fun`,`fun`),w4(`fire`,`s5`,[2020,0,-1180],-1,1.3,`fire`,`fun`),w4(`duck`,`s3`,[320,0,640],.7,1.1,`beach`,`fun`),T4(`s2`,[150,0,-560],.2,1.25),T4(`s2`,[-850,0,-250],1.9,1.1),T4(`s2`,[1480,0,-1720],3.4,1.35),T4(`s2`,[1560,0,1480],4.4,1.2,`beach`),T4(`s2`,[-1180,0,-1380],5.1,1.1,`comm`),T4(`s3`,[-640,0,-1900],2.8,1.15,`beach`),T4(`s3`,[-2230,0,60],1.2,1.1,`beach`),T4(`s3`,[200,0,2060],3,1.2,`beach`),T4(`s3`,[2320,0,-260],4,1,`beach`),...[[260,300,-260,1,`main`],[-230,260,-270,.8,`main`],[150,380,260,.7,`main`],[-330,330,-520,1.2,`uiux`],[-300,420,-760,.7,`uiux`],[-900,400,-1050,1,`uiux`],[960,360,-560,1.2,`prod`],[1130,290,-300,.8,`prod`],[1720,470,-60,.9,`prod`],[1150,460,980,1,`form`],[640,350,1e3,.8,`form`],[-1460,440,-420,1,`comm`],[-2010,370,-520,.8,`comm`],[-1380,540,-900,1.1,`comm`],[-1360,400,1240,.8,`fun`],[-80,310,-1720,1.1,`main`],[400,400,-1840,.8,`main`],[430,240,190,1,`main`],[-460,230,160,1,`main`]].map(([e,t,n,r,i],a)=>T4(`f4`,[e,t,n],a*1.7,r,i))],monsters:[{kind:`nessie`,at:[430,-420],r:95},{kind:`whale`,at:[-1e3,1e3],r:210},{kind:`octo`,at:[1180,560],r:0},{kind:`turtle`,at:[-560,560],r:120},{kind:`whale`,at:[1300,-900],r:170}]},n3=(e,t,n,r,i)=>({key:e,edge:1750,duck:i,monsters:r,start:{p:[0,262,-30],d:[0,.02,-1]},isles:[w4(`back`,`f4`,[0,236,0],0,2.1,e,`back`),...t.map(([t,n,r,i])=>w4(t,`p-`+t,[Math.sin(n)*r,i,-Math.cos(n)*r],E4(Math.sin(n)*r,-Math.cos(n)*r),1.3,e,`project`)),...n,...[[150,300,90,.8],[-170,200,60,.9],[90,170,-190,.7],[-380,330,-260,1],[420,280,-330,.9],[-620,260,420,1.1],[560,340,520,1.2],[-1050,380,-120,1.2],[1090,300,60,1],[120,420,640,.9]].map(([t,n,r,i],a)=>T4(`f4`,[t,n,r],a*2.1,i,e)),T4(`s2`,[-300,0,640],.6,1.2,e),T4(`s3`,[480,0,880],2,1.1,e),T4(`s3`,[-1180,0,480],4,1.1,e)]}),r3={main:t3,uiux:n3(`uiux`,[[`pulse`,-.55,800,270],[`tether`,.55,840,230]],[T4(`s2`,[0,0,-620],1,1.3,`uiux`)],[{kind:`whale`,at:[40,-330],r:110}],[0,60,-620]),uxr:n3(`uxr`,[[`fir`,-.55,800,250],[`eyes`,.55,840,280]],[T4(`s2`,[30,0,-900],2,1.2,`uxr`)],[{kind:`octo`,at:[80,-420],r:0}],[480,70,880]),toy:n3(`toy`,[[`castle`,0,760,250]],[T4(`s2`,[560,0,-420],1,1.3,`toy`),T4(`s3`,[-640,0,-560],2,1.3,`toy`)],[{kind:`nessie`,at:[-240,-330],r:90},{kind:`turtle`,at:[330,-760],r:110}],[-640,60,-560]),pack:n3(`pack`,[[`midori`,0,760,240]],[T4(`s2`,[-560,0,-460],1,1.3,`pack`),T4(`s3`,[620,0,-520],2,1.3,`pack`)],[{kind:`turtle`,at:[-160,-330],r:110},{kind:`whale`,at:[520,200],r:170}],[620,60,-520]),prod:n3(`prod`,[[`adaptfit`,-.92,820,270],[`lamp`,0,860,220],[`poshak`,.92,820,280]],[],[{kind:`whale`,at:[0,-300],r:160},{kind:`nessie`,at:[560,320],r:90}],[-300,80,640]),form:n3(`form`,[[`controller`,0,760,260]],[T4(`s2`,[560,0,-440],1,1.3,`form`),T4(`s2`,[-600,0,-520],2,1.4,`form`)],[{kind:`octo`,at:[-40,-330],r:0},{kind:`turtle`,at:[420,260],r:110}],[560,60,-440]),comm:n3(`comm`,[[`comic`,0,760,250]],[T4(`s3`,[-600,0,-480],1,1.3,`comm`),T4(`s2`,[600,0,-520],2,1.3,`comm`)],[{kind:`nessie`,at:[60,-360],r:100},{kind:`octo`,at:[-560,200],r:0}],[-600,60,-480])},i3=[[1760,95,640],[1690,130,430],[1560,190,230],[1700,260,20],[1980,240,-180],[2180,170,-420],[2240,120,-700],[2020,250,-900],[1740,200,-760],[1500,120,-560],[1300,70,-330],[1150,45,-60],[1160,50,240],[1340,60,480],[1560,80,640],[1760,90,760]],a3=e=>new K(e),Z=(e=0,t=0,n=0)=>new U(e,t,n),o3=Z(0,1,0),s3=e=>{let t=e;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}},c3=[`uiux`,`uxr`,`toy`,`pack`,`prod`,`form`,`comm`,`mail`],l3=b4.map(e=>`p-`+e.id),u3=[`h1`,`c1`,`s2`,`s3`,`s4`,`s5`,`f4`,...c3],d3=[`alive`,`village`,`trees`,`clouds`,`flying`,`marks`,`cats`,`play`,`mon`,`flyer`,`titles`,`war`,`deep`],Q={},f3={},p3=async(e,t)=>{let n=(await _1(e,!t)).land;f3[e]={geo:n.geo,bvh:new g4(n.geo),head:h1[e]}};async function m3(e){let t=0,n=u3.length+d3.length,r=()=>e(++t/n);await Promise.all([...u3.map(async e=>{await p3(e,c3.includes(e)),r()}),...d3.map(async e=>{Q[e]=await _1(e),r()})])}async function h3(){Object.assign(Q.marks,await _1(`marks2`));for(let e of l3)await p3(e,!0),await new Promise(e=>setTimeout(e,60))}var g3=new Map,_3=e=>{let t=g3.get(e);return t||g3.set(e,t=new g4(e)),t},v3={},y3=null,b3=null,x3=()=>y3??=i1({name:`tree`,side:2,vhead:`attribute vec3 aDark; varying vec3 vDk;
`,head:`varying vec3 vDk;
`,vert:`vDk = aDark; float sw = max(0., position.y - 2.) * .035; w.xz += vec2(sin(uTime * 1.6 + w.x * .06 + w.z * .04), cos(uTime * 1.3 + w.z * .05)) * sw; vec2 aw = w.xz - uWho.xz; float gust = smoothstep(34., 6., length(aw)) * smoothstep(40., 8., abs(w.y - uWho.y)); w.xz += normalize(aw + .01) * gust * max(0., position.y) * .16;`,frag:`
  float leaf = step(vC.r + .02, vC.g), h = vL.y / 11. * .8 + ao * .25; if (leaf > .5) base = mix(vDk, vI, mix(smoothstep(.12, .95, h), step(.50, h), .4)); if (!gl_FrontFacing && leaf > .5) n = -n; if (leaf > .5) ao = mix(.45, 1., ao); vec3 c = lit(base, n, shadowAt(vW, n), ao, vW);`}),S3=()=>b3??=i1({name:`cloud`,head:`uniform vec3 uCl0, uCl1;
`,frag:`
  float nl = dot(n, uSun); vec4 q = texture(uNoise, (vW.xz + vW.y) * .008); float e = nl + (q.r - .5) * .7 + n.y * .25, k = mix(smoothstep(-.55, .70, e), smoothstep(-.02, .10, e), .55); vec3 c = mix(uCl1, uCl0, k);
  c = mix(c, uGlow, smoothstep(.2, 1., pow(max(0., dot(normalize(vW - uCam), uSun)), 4.)) * .35); c += uSunCol * pow(1. - max(0., dot(n, normalize(uCam - vW))), 3.) * .10; gl_FragColor = vec4(mix(fogged(c, vW), c, .25), .1); return;`}),C3=null,w3=null,T3=()=>C3??=i1({name:`title`,frag:`float w = step(vC.r * .5, vC.b); vec3 c = w > .5 ? vec3(1., .985, .94) : vec3(.93, .33, .08) * (.78 + .34 * vL.y / 1.6); gl_FragColor = vec4(mix(fogged(c, vW), c, .85), .1); return;`}),E3=null,e6=()=>{let e=new ds(new xc(7600,40,24),i1({name:`sky`,side:1,depthWrite:!1,frag:`
    vec3 d = normalize(vW - uCam), k = sky(d); if (uNight > .01 && d.y > -.04) {
      float hi = smoothstep(-.02, .22, d.y), az = atan(d.x, d.z) / 6.28318, st = 0.; vec3 ad = abs(d); vec2 q = ad.y > max(ad.x, ad.z) ? d.xz / ad.y : ad.x > ad.z ? d.yz / ad.x + 7. : d.xy / ad.z + 13.;
      // stars in two sizes, they flicker a little
      for (int i = 0; i < 2; i++) { vec2 g = q * (i == 0 ? 26. : 62.), id = floor(g), f = fract(g) - .5; float h = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5453), h2 = fract(h * 57.31); st += step(i == 0 ? .78 : .72, h) * smoothstep((i == 0 ? .085 : .11) * (.55 + h2 * .7), 0., length(f - (vec2(h2, fract(h * 91.7)) - .5) * .6)) * (.65 + .45 * sin(uTime * (1. + h2 * 3.) + h * 40.)); }
      float band = dot(d, normalize(vec3(.55, .35, -.75))); vec4 nz = textureLod(uNoise, q * .35, 0.); float mw = exp(-band * band * 16.) * (.25 + 1.5 * nz.r * nz.b); k += uNight * hi * (st * vec3(1., .95, .84) * 1.5 + mw * vec3(.17, .16, .36));
      // slow curtains of green and violet light
      float y0 = .13 + textureLod(uNoise, vec2(az * 2. + uTime * .004, uTime * .005), 0.).r * .30, ray = textureLod(uNoise, vec2(az * 15. + uTime * .012, .3), 0.).b, on = smoothstep(.40, .60, textureLod(uNoise, vec2(az + .2, uTime * .003), 0.).r); float au = smoothstep(y0 - .03, y0 + .03, d.y) * exp(-max(0., d.y - y0) * 5.) * on * (.35 + 1.1 * ray); k += uNight * au * mix(vec3(.08, .74, .50), vec3(.52, .22, .86), smoothstep(.02, .34, d.y - y0)) * .72;
      float m = dot(d, uSun); vec3 mu = normalize(cross(uSun, vec3(0., 1., 0.))); vec2 mp = vec2(dot(d, mu), dot(d, cross(mu, uSun))); float cr = textureLod(uNoise, mp * 2.6 + .2, 0.).r; k = mix(k, vec3(1.05, 1.06, 1.02) * mix(.80, 1.06, smoothstep(.42, .52, cr)), smoothstep(.9962, .9966, m) * smoothstep(.6, 1., uNight)); k += uNight * vec3(.35, .45, .75) * pow(max(0., m), 60.) * .5;
      // one falling star every eleven seconds or so
      float ft = uTime / 11., fi = floor(ft), fk = fract(ft) * 9.; if (fk < 1.) { float a0 = fract(sin(fi * 91.7) * 4375.5) * 6.283, h0 = .35 + fract(sin(fi * 31.3) * 975.3) * .4; vec3 s0 = normalize(vec3(sin(a0), h0, cos(a0))), sd = normalize(vec3(cos(a0), -.5, -sin(a0))); vec3 v = d - s0 - sd * fk * .5; float al = -dot(v, sd), la = length(v + sd * al); k += uNight * vec3(1., .96, .85) * smoothstep(.0035, 0., la) * smoothstep(.20, 0., al) * step(0., al) * (1. - fk) * 1.6; }
    } gl_FragColor = vec4(k, 1.); return; vec3 c = base;`}));return e.frustumCulled=!1,e.renderOrder=-10,e},t6=[],n6=null,r6={},i6=640,a6=()=>Math.random()-.5,o6=(e,t)=>1-Math.exp(-e*t),s6=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),c6=new G,l6=new H,u6=Z(0,1,0),d6=Z(),f6=Z(),p6=new K,m6=e=>Math.atan2(Math.sin(e),Math.cos(e)),h6={levi:{n:1,v:27,s:1.5,w:[.045,1.5,15],dark:.95,glow:.6},squid:{n:1,v:20,s:1.35,w:[.05,1.3,7],dark:.85,glow:.6},manta:{n:5,v:13,s:1.5,w:[.08,1.8,1.2],dark:.62,glow:0},shark:{n:7,v:16,s:1.25,w:[.17,5,2.2],dark:.85,glow:0},fish:{n:84,v:11,s:4.4,w:[1.5,9,.3],dark:.5,glow:.1},jelly:{n:34,v:1.6,s:5,w:[.5,1,.2],dark:.1,glow:.75}},g6=class{root=new ni;scene=new ui;cam=new mu(-640,i6,i6,-640,1,900);rt;all=[];mesh={};odd=0;leap=null;leapT=9;jump;jt=99;jumpT=4;jp=Z();jd=Z();js=[];jaws=new ni;jawA;jawB;low=0;bite=-1;rest=14;hunter=0;bit=!1;constructor(e){let t=e?448:800;this.rt=new wn(t,t,{depthBuffer:!1}),this.rt.texture.generateMipmaps=!1,X.uDeep.value=this.rt.texture,this.cam.up.set(0,0,-1);for(let e of Object.keys(h6)){let t=h6[e],n=i1({name:`deep`+e,side:2,depthTest:!1,depthWrite:!1,transparent:!0,vert:`vec3 sd = normalize((m * vec4(1., 0., 0., 0.)).xyz); w.xyz += sd * sin(position.z * ${t.w[0].toFixed(3)} - uTime * ${t.w[1].toFixed(2)} + vI.b * 40.) * ${(t.w[2]*t.s).toFixed(2)} * (.35 + .65 * smoothstep(-1., 1., position.z / ${(e===`levi`?110:e===`squid`?90:e===`fish`?1:16).toFixed(1)}));`,frag:`float gl = step(.9, vFx.x); gl_FragColor = vec4(vI.r * (1. - gl), gl * vI.g + (1. - gl) * vI.g * ${e===`fish`?`1.`:e===`levi`||e===`squid`?`(.10 + .75 * smoothstep(.62, .80, fract(vL.z * `+(e===`levi`?`.075`:`.11`)+`)) * smoothstep(3., 7., vL.y)) * uNight`:`0.`}, 0., 1.); return; vec3 c;`});n.blending=5,n.blendEquation=104,n.blendSrc=n.blendDst=201;let r=this.mesh[e]=new Ss(Q.deep[e].geo,n,t.n);r.frustumCulled=!1,this.scene.add(r);for(let n=0;n<t.n;n++){let i=e===`fish`?Math.floor(n/14)*14:-1,a={k:e,i:n,x:a6()*i6*2,z:a6()*i6*2,a:Math.random()*6.28,v:t.v*(.8+Math.random()*.4),s:t.s*(e===`levi`||e===`squid`?1:.7+Math.random()*.6),dark:t.dark*(.7+Math.random()*.3),glow:t.glow*(.6+Math.random()*.4),ph:Math.random(),vis:1,fin:null,lead:i===n?-1:i};if(e===`shark`&&n<3){a.s=h6.shark.s,a.dark=1;let e=a.fin=new ds(Q.deep.shark.geo,y1());e.scale.setScalar(a.s),this.root.add(e)}(e===`levi`||e===`squid`)&&(a.vis=0),this.all.push(a),r.setColorAt(n,p6.setRGB(0,0,0))}}let n=this.jump=new Ss(Q.deep.fish.geo,y1(),16);n.frustumCulled=!1,n.visible=!1,this.root.add(n),this.js=Array.from({length:16},(e,t)=>({x:a6()*26,z:a6()*30,w:t*.07+Math.random()*.2,h:9+Math.random()*7})),this.jawA=new ds(Q.deep.jawA.geo,y1()),this.jawB=new ds(Q.deep.jawB.geo,y1()),this.jaws.add(this.jawA,this.jawB),this.jaws.visible=!1,this.root.add(this.jaws)}open(e,t,n,r){return!e.world.solids.some(e=>e.ground&&e.c.y-e.r<60&&Math.hypot(e.c.x-t,e.c.z-n)<e.r+r)}update(e,t,n){let r=n.fl,i=r.pos,a=r.mode===`air`&&n.state===`fly`,o=X.uNight.value;this.root.visible=n.state!==`warp`;let s=e=>this.all.find(t=>t.k===e);for(let o of[`levi`,`squid`]){let c=s(o),l=(e+(o===`levi`?66:20))%92<46;if(l&&c.vis<.02){let e=Math.random()*6.28;c.x=i.x+Math.sin(e)*420,c.z=i.z+Math.cos(e)*420,c.a=Math.atan2(-(i.x+r.vel.x*5-c.x),-(i.z+r.vel.z*5-c.z))}c.vis+=(+!!l-c.vis)*o6(.5,t);let u=i.x+r.vel.x*3-c.x,d=i.z+r.vel.z*3-c.z;Math.hypot(u,d)>210?c.a+=s6(m6(Math.atan2(-u,-d)-c.a),-1,1)*.16*t:c.a+=Math.sin(e*.2)*.06*t,c.v=h6[o].v*(1+s6(Math.hypot(u,d)/500)*1.1),a&&i.y<240&&c.vis>.6&&Math.hypot(i.x-c.x,i.z-c.z)<150&&this.open(n,i.x,i.z,20)&&n.saw(o===`levi`?`Leviathan`:`Giant squid`)}for(let o of this.all){let s=o.lead>=0?this.all.find(e=>e.k===o.k&&e.i===o.lead):null;if(s){let n=o.i-o.lead,r=s.x+Math.sin(n*2.4)*(14+n*3.4),i=s.z+Math.cos(n*2.4)*(14+n*3.4);o.x+=(r-o.x)*o6(1.2,t),o.z+=(i-o.z)*o6(1.2,t),o.a+=m6(s.a+Math.sin(e+n)*.2-o.a)*o6(2,t)}else{if(o.k!==`levi`&&o.k!==`squid`&&(o.a+=Math.sin(e*.31+o.ph*20)*.22*t,o.fin&&a&&i.y<110)){let e=i.x+r.vel.x*1.2-o.x,n=i.z+r.vel.z*1.2-o.z,a=Math.hypot(e,n),s=Math.atan2(-e,-n)+(a<120?1.5:0);o.a+=s6(m6(s-o.a),-1,1)*.8*t,o.v+=((a>160?44:22)-o.v)*o6(1,t)}o.x-=Math.sin(o.a)*o.v*t,o.z-=Math.cos(o.a)*o.v*t}if(!s){let e=i6*1.12;o.x-i.x>e?o.x-=2*e:o.x-i.x<-716.8000000000001&&(o.x+=2*e),o.z-i.z>e?o.z-=2*e:o.z-i.z<-716.8000000000001&&(o.z+=2*e)}if(o.fin){let r=i.y<260?-4.6*o.s+Math.sin(e*.7+o.ph*9)*1.3:-30;o.fin.position.set(o.x,r,o.z),o.fin.rotation.set(0,o.a+Math.sin(e*5+o.ph*9)*.06,0),o.fin.visible=r>-20&&this.open(n,o.x,o.z,14),o.fin.visible&&Math.random()<t*5&&Math.hypot(o.x-i.x,o.z-i.z)<300&&n.splash(f6.set(o.x-Math.sin(o.a)*4,0,o.z-Math.cos(o.a)*4).clone(),.5)}}if(this.hunt(t,n,a),this.leaps(t,n,a,o),++this.odd&1||i.y>800)return;let c=i6*2/this.rt.width,l=Math.round((i.x+r.vel.x)/c)*c,u=Math.round((i.z+r.vel.z)/c)*c;this.cam.position.set(l,400,u),this.cam.lookAt(l,0,u),this.cam.updateMatrixWorld();for(let t of this.all){let n=t.s,a=t.dark*t.vis;t.k===`jelly`&&(n*=1+Math.sin(e*2+t.ph*30)*.14),t.k===`shark`&&t.i===3&&this.hunter>0&&(n=1.5+this.hunter*2.2,a=this.hunter,t.x=i.x+r.vel.x*.3,t.z=i.z+r.vel.z*.3,t.a=r.yaw);let o=this.mesh[t.k];c6.compose(f6.set(t.x,0,t.z),l6.setFromAxisAngle(u6,t.a),d6.setScalar(n)),o.setMatrixAt(t.i,c6),o.setColorAt(t.i,p6.setRGB(a,t.glow*t.vis,t.ph))}for(let e in this.mesh){let t=this.mesh[e];t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0}let d=n.view.r;d.setRenderTarget(this.rt),d.setClearColor(0,0),d.clear(),d.render(this.scene,this.cam),d.setRenderTarget(null),X.uDeepAt.value.set(l,u,i6)}hunt(e,t,n){let r=t.fl,i=this.jaws;if(this.rest-=e,this.bite<0){let a=n&&r.pos.y<15&&this.rest<0&&this.open(t,r.pos.x,r.pos.z,80)&&this.open(t,r.pos.x+r.vel.x*2.5,r.pos.z+r.vel.z*2.5,60);this.low=a?this.low+e:Math.max(0,this.low-e*2.5),this.low>4&&this.hunter===0&&(t.sound.far(),t.hud.say(`Something is below you`,`Pull up.`,1.8)),this.hunter+=(+(this.low>4)-this.hunter)*o6(1.6,e),this.hunter<.01&&(this.hunter=0),this.low>6.2&&(this.bite=0,this.bit=!1,this.low=0,this.rest=45,i.position.set(r.pos.x+r.vel.x*1.3,-48,r.pos.z+r.vel.z*1.3),i.rotation.y=r.yaw,t.sound.whale(),t.splash(i.position.clone(),9,2));return}let a=this.bite+=e,o=s6(a/.85),s=a<1.75?-48+46*(1-(1-o)**2):-2-60*s6((a-1.75)/1.3)**2,c=s6((a-1.2)/.16);this.hunter=Math.max(0,this.hunter-e),i.visible=a<3.1,i.position.y=s;let l=-.42+.8*c*c;if(this.jawA.rotation.x=l,this.jawB.rotation.x=-l,a<1.8&&Math.random()<.7&&t.splash(i.position.clone().add(Z(a6()*50,0,a6()*50)),4),!this.bit&&c>=.6){this.bit=!0,t.sound.crash(),t.shake=Math.max(t.shake,.9);let e=Math.hypot(r.pos.x-i.position.x,r.pos.z-i.position.z);n&&e<21&&r.pos.y<33?(t.hit(.28,r.pos),r.pos.y+=16,r.kick=1):e<160&&t.trick(`Got away`,200),t.saw(`Big mouth`)}a>3.1&&(this.bite=-1)}leaps(e,t,n,r){let i=t.fl,a=i.pos,o=n&&a.y<190;this.leapT-=e,this.jumpT-=e;let s=(e,t)=>Z(a.x,0,a.z).addScaledVector(i.vel,e/Math.max(40,i.speed)).addScaledVector(i.right,t).setY(0);if(o&&this.leapT<0&&!this.leap){this.leapT=1;let e=s(260,(Math.random()<.5?-1:1)*(50+Math.random()*50));if(this.open(t,e.x,e.z,60)){this.leapT=15+Math.random()*12;let n=new ds(Q.deep[Math.random()<.5?`manta`:`shark`].geo,y1());n.layers.enable(1),this.root.add(n),this.leap={o:n,p:e,d:i.right.clone().setY(0).normalize().multiplyScalar(e.clone().sub(a).dot(i.right)>0?-1:1),t:0,L:90,H:34+Math.random()*14,T:3.1},t.splash(e.clone(),7)}}let c=this.leap;if(c){c.t+=e/c.T;let n=c.t,r=-9+(c.H+9)*4*n*(1-n);c.o.position.copy(c.p).addScaledVector(c.d,c.L*n).setY(r),c.o.rotation.set(Math.atan2((c.H+9)*4*(1-2*n),c.L),Math.atan2(-c.d.x,-c.d.z),Math.sin(n*Math.PI)*.5,`YXZ`),Math.random()<e*22&&t.splash(c.o.position.clone(),.6),n>.93&&n-e/c.T<=.93&&t.splash(c.o.position.clone(),8,1),n>=1&&(c.o.removeFromParent(),this.leap=null)}if(o&&a.y<130&&this.jumpT<0){this.jumpT=1;let e=s(170,a6()*90);this.open(t,e.x,e.z,30)&&(this.jumpT=5+Math.random()*5+r*2,this.jt=0,this.jp.copy(e),this.jd.copy(i.vel).setY(0).normalize().applyAxisAngle(u6,a6()*2),this.jump.visible=!0)}if(this.jt<3){let n=this.jt;this.jt+=e,this.js.forEach((e,r)=>{let i=s6((this.jt-e.w)/1.35),a=Math.atan2(-this.jd.x,-this.jd.z),o=-2+e.h*4*i*(1-i);f6.set(this.jp.x+e.x+this.jd.x*i*26,o,this.jp.z+e.z+this.jd.z*i*26),l6.setFromEuler(new lr(Math.atan2(e.h*4*(1-2*i),26),a,0,`YXZ`)),c6.compose(f6,l6,d6.setScalar(i>0&&i<1?2.6:.001)),this.jump.setMatrixAt(r,c6),(n<=e.w&&this.jt>e.w||i>.94&&n<e.w+1.27&&this.jt>=e.w+1.27)&&t.splash(f6.clone(),.8)}),this.jump.instanceMatrix.needsUpdate=!0,this.jt>=3&&(this.jump.visible=!1)}}},_6=2.6,v6=1.69,y6=(e=0,t=0,n=0)=>new U(e,t,n),b6=y6(0,1,0),x6=(e,t,n)=>Math.max(t,Math.min(n,e)),S6=(e,t)=>1-Math.exp(-e*t),C6=e=>e*e*(3-2*e),w6=new H,T6=class{mode=`air`;pos=y6(0,360,160);vel=y6();fwd=y6(0,0,-1);up=y6(0,1,0);right=y6(1,0,0);quat=new H;base=new H;speed=62;set=62;turn=0;pull=0;bank=0;kick=0;g=0;spin=0;spinDir=0;flip=0;wobble=0;boosting=!1;fuel=1;empty=!1;air=0;still=0;loop=0;hp=1;bumpT=0;leaving=!1;brake=0;slip=0;vd=y6(0,0,-1);went=0;guide=null;noAuto=0;on={};ix=0;iy=0;bv=0;rest=0;safe=[];safeT=0;insideT=0;stuckT=0;anchor=y6();safeHit=0;dodge=y6();wasBoost=!1;gn=y6(0,1,0);wave=0;hold=0;rise=0;path=null;len=1;u=0;stopAt=null;dir0=y6();hop0=y6();hop1=y6();hopA=new H;hopB=new H;hopT=0;hopL=1;q=new H;a=y6();off=new H;axes(){this.fwd.set(0,0,-1).applyQuaternion(this.base),this.up.set(0,1,0).applyQuaternion(this.base),this.right.set(1,0,0).applyQuaternion(this.base)}spinBase(e,t){this.base.premultiply(this.q.setFromAxisAngle(e,t)).normalize(),this.axes()}level(e){let t=this.fwd.clone().cross(b6);t.lengthSq()<1e-4&&t.copy(this.right),this.spinBase(t.normalize(),e)}aim(e,t=b6){let n=e.clone().normalize().negate(),r=t.clone().cross(n);r.lengthSq()<1e-5&&r.set(1,0,0),r.normalize(),this.base.setFromRotationMatrix(new G().makeBasis(r,n.clone().cross(r),n)),this.axes()}swing(e,t=b6){let n=this.base.clone().multiply(this.off);this.aim(e,t),this.off.copy(this.base).invert().multiply(n)}show(e,t,n){this.off.slerp(w6,S6(6,e)),this.quat.copy(this.base).multiply(this.off).multiply(this.q.setFromEuler(new lr(t,0,n,`YXZ`)))}get yaw(){return Math.atan2(-this.fwd.x,-this.fwd.z)}put(e,t,n=62){this.mode=`air`,this.pos.copy(e),this.aim(t),this.off.identity(),this.quat.copy(this.base),this.speed=n,this.set=x6(this.set,49.6,112),this.fresh(),this.safe=[{p:e.clone(),f:this.fwd.clone()}],this.vel.copy(this.fwd).multiplyScalar(n)}fresh(){this.turn=this.pull=this.bank=this.bv=this.ix=this.iy=this.spin=this.flip=this.wobble=this.loop=this.still=this.stuckT=this.insideT=this.wave=0,this.path=this.stopAt=null,this.leaving=!1,this.hold=this.rise=0,this.air=1,this.brake=this.slip=this.went=0,this.vd.copy(this.fwd),this.anchor.copy(this.pos),this.dodge.set(0,0,0)}barrel(e){return this.mode===`air`&&this.spin<=0&&this.flip<=0&&(this.spin=1,this.spinDir=e,!0)}turnBack(){return this.mode===`air`&&this.flip<=0&&this.spin<=0&&(this.flip=1,this.kick=Math.max(this.kick,.6),!0)}give(e){this.fuel=Math.min(1,this.fuel+e),this.fuel>.2&&(this.empty=!1)}step(e,t,n){this.kick=Math.max(0,this.kick-e*1.5),this.safeHit-=e,this.noAuto-=e,this.bumpT=Math.max(0,this.bumpT-e),this.wobble=Math.max(0,this.wobble-e*1.4),this.boosting=t.boost&&!this.empty&&this.fuel>0&&this.mode===`air`&&this.rise<=0,this.boosting?(this.fuel-=e/4,this.rest=.5,this.fuel<=0&&(this.fuel=0,this.empty=!0)):(this.rest-=e,this.rest<=0&&(this.fuel=Math.min(1,this.fuel+e/8)),this.fuel>.22&&(this.empty=!1)),this.boosting&&!this.wasBoost&&(this.kick=1),this.wasBoost=this.boosting,this.mode!==`gone`&&(this.mode!==`air`&&(this.vd.copy(this.fwd),this.brake=this.slip=0),this.mode===`auto`?this.glide(e,t):this.mode===`hop`?this.hop(e):this.mode===`ground`?this.roll(e,t,t.boost,n):(this.fly(e,t,n),this.solid(e,n)))}fly(e,t,n){this.air+=e,this.still=0;let r=this.boosting;t.gas&&(this.set=x6(this.set+t.gas*e*(t.gas<0?44:38),30,112)),r&&this.set<62&&(this.set=62),this.ix+=(t.x-this.ix)*S6(Math.abs(t.x)>.05?6:8,e),this.iy+=(t.y-this.iy)*S6(6,e);let i=x6((62-this.speed)/30,0,1),a=this.brake+=((t.brake&&this.flip<=0?1:0)-this.brake)*S6(t.brake?6:3.4,e),o=(r?.95:1.12+i*.25)+a*.95,s=this.fwd.y,c=this.up.y<0;this.hold=Math.abs(t.y)>.6?Math.min(1,this.hold+e/.8):Math.max(0,this.hold-e*4),this.rise>0&&(this.rise-=e,t.y>-.3&&(this.iy=Math.max(this.iy,x6((.5-s)*3,0,.9)))),this.turn=this.ix*1.22*o,this.pull=this.iy*(1+.72*C6(this.hold))*o;let l=Math.min(s,this.vd.y),u=24+52*Math.max(0,-l)*this.speed/62,d=l<0&&this.pos.y<u?x6((u-this.pos.y)/u*2.6,0,1):0;d&&this.pull*(c?-1:1)<0&&(this.pull*=1-d),this.flip>0&&(this.flip=Math.max(0,this.flip-e/1.05),this.pull=Math.PI/1.05*1.02,this.turn*=.2);let f=24+this.speed*1.55,p=this.flip>0||c?null:n.ahead(this.pos,this.a.copy(this.fwd),f);if(p&&!(p.ground&&p.n.y>.6)){let t=1-p.d/f;this.dodge.lerp(p.n.clone().multiplyScalar(1).add(y6(0,p.n.y<-.4?-.4:.55,0)).normalize().multiplyScalar(t*(1.1+t)),S6(9,e))}else this.dodge.multiplyScalar(1-S6(3.2,e));if(this.dodge.lengthSq()>1e-4&&(this.turn+=x6(this.dodge.dot(this.right)*2.4,-1.7,1.7),this.pull+=x6(this.dodge.dot(this.up)*2.4,-1.2,1.7)),this.guide){let e=this.guide.dot(this.right),t=this.guide.dot(this.fwd);this.turn+=t<-.2?e<0?-1.3:1.3:x6(e*1.6,-1.2,1.2)}this.spinBase(this.right,this.pull*e);let m=s*s,h=y6(0,(this.up.y>=-.04?1:-1)*(1-m),0).addScaledVector(this.up,m+.02).normalize();this.spinBase(h,-this.turn*e);let g=this.flip>0||Math.abs(this.iy)>.3&&(c||Math.abs(s)>.5)?0:(c?3.6:3.2)*(1-m*m*m);g>0&&this.spinBase(this.fwd,Math.atan2(this.right.y,this.up.y)*S6(g,e)),Math.abs(t.y)<.06&&this.flip<=0&&!c&&this.spinBase(this.right,-Math.asin(x6(this.fwd.y,-1,1))*S6(1.2,e)),Math.abs(this.pull)>.5?(this.loop+=this.pull*e,Math.abs(this.loop)>6.1&&(this.loop=0,this.on.loop?.())):c||(this.loop=0);let _=this.hp<.25?.9+.08*Math.sin(performance.now()*.011):1,v=Math.max(0,Math.hypot(this.turn*.8,this.pull)-.6)*(this.flip>0?.3:1),y=a>.3?28:(r?172:this.set*_)-this.fwd.y*(r?18:s<0?30:14);this.speed+=(y-this.speed)*S6(a>.3?1.9:r?2.5:y<this.speed?1.15:1.5,e)+this.kick*e*80-v*this.speed*(r?.3:.52)*e,this.speed=Math.max(26,this.speed),d&&this.level(Math.min(-Math.asin(x6(this.fwd.y,-1,0)),2.6*d*e)),this.pos.y>1e3&&this.fwd.y>0&&this.level(-this.fwd.y*S6(2.5,e));let b=x6(+-this.turn,-1.3,1.3)+Math.sin(performance.now()*.023)*(this.wobble*.25+(this.hp<.25?.04:0));this.bv+=((b-this.bank)*55-this.bv*11.5)*e,this.bank+=this.bv*e;let x=0,S=0;this.spin>0&&(this.spin=Math.max(0,this.spin-e/.62),x=this.spinDir*52*Math.sin(this.spin*Math.PI),S=this.spin>0?-this.spinDir*C6(1-this.spin)*Math.PI*2:0),this.show(e,this.pull*.07,this.bank+S),this.g+=(Math.min(1,Math.hypot(this.turn,this.pull*1.1)/1.25)-this.g)*S6(6,e),this.vd.lerp(this.fwd,S6(9-8.2*a,e)),this.vd.lengthSq()<.01&&this.vd.copy(this.fwd),this.vd.normalize(),this.slip=this.vd.angleTo(this.fwd),this.vel.copy(this.vd).multiplyScalar(this.speed),x&&this.vel.addScaledVector(this.right,x)}solid(e,t){let n=this.vel.length()*e,r=this.vel.clone().normalize(),i=t.cast(this.pos,r,n+2.4),a=null,o=!1;i?(this.pos.addScaledVector(r,Math.max(0,i.d-2.4)),a=i.n.clone(),o=i.ground):this.pos.addScaledVector(r,n);let s=y6(1,0,0).applyQuaternion(this.quat);for(let[e,n]of[[0,2.1],[3.7,1.1],[-3.7,1.1]]){let r=t.touch(this.a.copy(this.pos).addScaledVector(s,e),n);r&&(this.pos.addScaledVector(r.n,Math.min(1.6,r.depth+.02)),!a||r.n.dot(this.vel)<a.dot(this.vel))&&(a=r.n.clone(),o=r.ground)}if(a&&this.meet(a,o),this.pos.y<2.6&&(this.pos.y=_6,this.fwd.y<.02&&this.level((.02-this.fwd.y)*S6(8,e))),(this.safeT-=e)<0&&(this.safeT=.35,this.pos.y>14&&!t.touch(this.pos,13)&&(this.safe.push({p:this.pos.clone(),f:this.fwd.clone()}),this.safe.length>8&&this.safe.shift()),t.inside(this.pos)?this.insideT+=.35:this.insideT=0,this.insideT>.9))return this.rescue(t);if(this.went+=Math.min(50,this.pos.distanceTo(this.anchor)),this.anchor.copy(this.pos),(this.stuckT+=e)>3){if(this.went<24)return this.rescue(t);this.stuckT=this.went=0}}meet(e,t){let n=-this.vel.dot(e);if(n<=0)return;if(t&&e.y>.6&&this.up.y>.2&&this.air>.3){let t=this.vel.clone().addScaledVector(e,n);if(n>78&&this.hurt(`light`,e),this.hp<=0)return;this.mode=`ground`,this.gn.copy(e),this.speed=Math.min(64,t.length()*.9),t.lengthSq()<1&&t.copy(this.fwd).setY(0),this.swing(t,e),this.spin=this.flip=0,this.air=0,this.still=0,this.stopAt=null,this.set=Math.max(this.set,49.6),this.on.land?.(n);return}let r=this.vel.length(),i=this.vel.clone().addScaledVector(e,n);i.length()<r*.2&&i.addScaledVector(this.right,r*(this.right.dot(e)<0?-.4:.4)).addScaledVector(e,-i.dot(e));let a=n>96?`hard`:n>50?`light`:`scrape`,o=i.normalize().addScaledVector(e,a===`scrape`?.16:.55).normalize();o.y=x6(o.y,this.pos.y<40?.05:-.3,.4),this.swing(o),this.vd.copy(this.fwd),this.speed=Math.max(40,r*(a===`hard`?.5:a===`light`?.68:.97)),this.flip=this.spin=0,this.dodge.copy(e).multiplyScalar(.7),a!==`scrape`&&(this.wobble=1,this.kick=0),this.hurt(a,e)}hurt(e,t){e!==`scrape`&&(this.safeHit>0?e=`scrape`:(this.safeHit=2,this.hp-=e===`hard`?.2:.07,this.hp<.005&&(this.hp=0),this.bumpT=1)),this.on.crash?.(e,t,this.pos.clone().addScaledVector(t,-2))}rescue(e,t=``,n=!1){let r=this.safe[Math.max(0,this.safe.length-3)]??{p:this.pos.clone().add(y6(0,60,0)),f:this.fwd.clone()};for(let t=this.safe.length-1;t>=0;t--)if(!e.touch(this.safe[t].p,12)&&!e.inside(this.safe[t].p)){r=this.safe[t];break}let i=r.p.clone();for(let t=0;t<14&&(e.touch(i,12)||e.inside(i));t++)i.y+=24;let a=-1,o=r.f.clone().setY(.06);for(let t=0;t<14;t++){let n=t/14*6.283,s=y6(Math.sin(n),.08,Math.cos(n)).normalize(),c=e.cast(i,s,420),l=(c?c.d:420)+s.dot(r.f)*60;l>a&&(a=l,o=s)}n?this.put(i,o,62):(this.hop0.copy(this.pos),this.hop1.copy(i),this.hopA.copy(this.base).multiply(this.off),this.aim(o),this.hopB.copy(this.base),this.off.identity(),this.hopT=0,this.hopL=x6(this.hop0.distanceTo(i)/90,.8,1.8),this.mode=`hop`,this.spin=this.flip=0,this.path=this.stopAt=null),this.on.rescue?.(t)}hop(e){this.hopT=Math.min(1,this.hopT+e/this.hopL);let t=C6(this.hopT),n=this.pos.clone();this.pos.lerpVectors(this.hop0,this.hop1,t).add(y6(0,Math.sin(t*Math.PI)*14,0)),this.base.slerpQuaternions(this.hopA,this.hopB,t),this.axes(),this.quat.copy(this.base),this.vel.copy(this.pos).sub(n).divideScalar(Math.max(e,.001)),this.turn*=1-S6(5,e),this.pull*=1-S6(5,e),this.bank*=1-S6(5,e),this.speed+=(62-this.speed)*S6(4,e),this.hopT>=1&&(this.fresh(),this.mode=`air`)}roll(e,t,n,r){let i=x6(t.y+t.gas,-1,1),a=this.speed;if(this.air=0,this.g*=1-S6(6,e),n&&this.speed<20&&r.cast(this.a.copy(this.pos).addScaledVector(b6,2),y6(this.fwd.x,.42,this.fwd.z).normalize(),190))return this.launch(r);if(n)this.stopAt=null,this.speed+=(this.speed<0?70:44)*e;else if(this.stopAt&&Math.abs(i)<.2){let t=this.a.copy(this.stopAt).sub(this.pos).dot(this.dir0);t<1||this.speed<1?(this.speed=0,this.stopAt=null):this.speed=Math.max(3,this.speed-this.speed*this.speed/(2*t)*e)}else if(i>.2){this.stopAt=null;let t=24*i;this.speed=this.speed<t?Math.min(t,this.speed+(this.speed<0?40:17)*e):this.speed-14*e}else if(i<-.2)this.stopAt=null,this.speed=this.speed>0?this.speed-42*e:Math.max(-9,this.speed-12*e);else{let t=(Math.abs(this.speed)>26?25:9)*e;this.speed=Math.abs(this.speed)<t?0:this.speed-Math.sign(this.speed)*t}this.ix+=(t.x-this.ix)*S6(9,e),this.turn=this.stopAt?0:this.ix*1.8*x6(Math.abs(this.speed)/7,.5,1)*(1-.6*x6(Math.abs(this.speed)/62,0,1))*(this.speed<-1?-1:1);let o=this.fwd.clone(),s=this.pos.clone().addScaledVector(this.gn,.5),c=Math.abs(this.speed)>.5?r.cast(s,o,4.6+Math.abs(this.speed)*e):null;if(c&&c.n.dot(this.gn)<.72){let e=this.speed;this.speed=e>12?-4:0,this.stopAt=null,this.pos.addScaledVector(c.n,.3),e>5&&this.on.crash?.(`scrape`,c.n,s.addScaledVector(o,4))}this.pos.addScaledVector(this.fwd,this.speed*e);let l=4.890000000000001+(this.speed>24?.9:2.6),u=y6().crossVectors(this.fwd,b6).normalize(),d=null;for(let e of[0,1.6,-1.6])if((d=r.cast(this.a.copy(this.pos).addScaledVector(b6,3.2).addScaledVector(u,e),y6(0,-1,0),l))&&d.n.y>=.5)break;if(!d||d.n.y<.5){this.mode=`air`,this.air=0,this.speed=Math.max(34,this.speed),this.set=Math.max(this.set,49.6),this.stopAt=null,this.on.lift?.(),this.vel.copy(this.fwd).multiplyScalar(this.speed);return}this.gn.lerp(d.n,S6(12,e)).normalize();let f=this.a.y-d.d+v6;this.pos.y+=(f-this.pos.y)*S6(f>this.pos.y?40:16,e),this.spinBase(this.gn,-this.turn*e);let p=this.fwd.clone().addScaledVector(this.gn,-this.fwd.dot(this.gn)).normalize();this.aim(p,this.gn),this.bank+=(this.ix*.1*x6(this.speed/30,0,1)-this.bank)*S6(8,e);let m=x6((this.speed-a)/Math.max(e,.001)*.0016,-.05,.06);if(this.pull+=(m*8-this.pull)*S6(6,e),this.show(e,this.pull*.12+Math.sin(performance.now()*.05)*Math.min(.004,Math.abs(this.speed)*2e-4),this.bank),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.speed>34&&n)this.mode=`air`,this.air=0,this.stopAt=null,this.rise=1.7,this.set=Math.max(this.set,62),this.spinBase(this.right,.16),this.iy=Math.max(this.iy,.5),this.pos.y+=.3,this.anchor.set(1e5,0,0),this.stuckT=0,this.noAuto=5,this.on.lift?.();else if(Math.abs(this.speed)<.4){let t=this.still;this.still+=e,t<.25&&this.still>=.25&&this.on.stop?.()}else this.still=0}clearPath(e,t,n,r){let i=9,a=new vc(e,!1,`centripetal`);for(let o=0;o<7;o++){let s=-1;for(let e=0;e<30-r;e++){let n=a.getPoint(e/30),i=a.getPoint((e+1)/30).clone().sub(n),o=i.length();if(o<.01)continue;i.divideScalar(o);let c=y6(-i.z,0,i.x).normalize().multiplyScalar(e===29?13:e>3&&e<30-r-3?6.5:0),l=o+(e===29?200:4);if(e===29&&i.setY(i.y*.1).normalize(),t.cast(n,i,l)||(c.x||c.z)&&(e===29?[1,-1,2.3,-2.3]:[1,-1]).some(e=>t.cast(n.clone().addScaledVector(c,e),i,l))||e===29&&[6,12,18,24].some(e=>t.cast(n.clone().setY(n.y+e),i,l))){s=e/30;break}}if(s<0){i=o;break}n(e,s),a=new vc(e,!1,`centripetal`)}return a.arcLengthDivisions=160,this.path=a,this.len=a.getLength(),this.u=0,this.mode=`auto`,this.flip=this.spin=this.still=this.wave=0,i}launch(e){let t=this.fwd.clone().setY(0).normalize(),n=n=>{let r=t.clone().applyAxisAngle(b6,n),i=(e,t)=>this.pos.clone().addScaledVector(r,e).add(y6(0,t,0));return this.clearPath([this.pos.clone(),this.pos.clone().addScaledVector(t,9).addScaledVector(r,7).add(y6(0,.6,0)),i(54,24),i(112,66)],e,e=>{e[1].y+=3,e[2].y+=15,e[3].y+=24},0)},r=0,i=99;for(let e of[0,.5,-.5,1,-1,1.5,-1.5,2.1,-2.1,2.8,-2.8]){let t=n(e)+Math.abs(e)*.8;if(t<i&&(i=t,r=e),i<=1)break}if(i>=9)return this.path=null,this.mode=`air`,this.on.lift?.(),this.rescue(e);n(r),this.leaving=!0,this.stopAt=null,this.set=Math.max(this.set,62),this.speed=Math.max(12,this.speed),this.on.lift?.()}autoland(e,t,n,r){let i=e.clone().addScaledVector(t,10).setY(e.y+v6),a=i.clone().addScaledVector(t,-100).setY(i.y+20),o=i.clone().addScaledVector(t,-220).setY(i.y+54),s=this.pos.clone(),c=s.clone().addScaledVector(this.fwd,x6(s.distanceTo(o)*.28,36,110));c.y<20&&(c.y=20);let l=s.clone().sub(i),u=-l.dot(t),d=l.clone().addScaledVector(t,u).setY(0).length(),f=[],p;if(u>90&&u<300&&d<u*.45&&this.fwd.dot(t)>.55)p=[s,s.clone().addScaledVector(this.fwd,u*.22),i.clone().addScaledVector(t,-u*.36).setY(i.y+8+u*.1),i];else{if(o.clone().sub(c).dot(t)<60){let e=y6(-t.z,0,t.x),n=Math.sign(l.dot(e))||1,r=Math.max(170,Math.abs(l.dot(e)));f.push(i.clone().addScaledVector(e,n*r).addScaledVector(t,-30).setY(Math.max(i.y+90,(s.y+i.y)/2+40)),i.clone().addScaledVector(e,n*130).addScaledVector(t,-290).setY(i.y+78))}p=[s,c,...f,o,a,i]}this.clearPath(p,r,(e,t)=>{let n=Math.max(1,Math.min(e.length-3,Math.round(t*(e.length-1))));e[n].y+=46,n+1<e.length-2&&(e[n+1].y+=46)},4),this.leaving=!1,this.dir0.copy(t),this.stopAt=n.clone()}glide(e,t){if(!this.leaving&&(this.wave=Math.abs(t.x)>.5||Math.abs(t.y)>.5?this.wave+e:0,this.air+=e,t.boost||t.gas>0||this.wave>.3&&this.air>.6)){this.mode=`air`,this.air=1,this.path=null,this.stopAt=null,this.set=Math.max(this.set,62),this.noAuto=6,this.stuckT=0,this.anchor.copy(this.pos);return}let n=this.path,r=(1-this.u)*this.len;this.speed+=((this.leaving?68:r>240?88:42+r*.19)-this.speed)*S6(this.leaving?1.7:1.6,e),this.u=Math.min(1,this.u+this.speed*e/this.len),n.getPointAt(this.u,this.pos);let i=n.getTangentAt(Math.min(.9999,this.u)),a=this.yaw;!this.leaving&&r<60&&i.lerp(this.dir0,1-r/60).normalize(),this.swing(i);let o=this.yaw-a;if(o=Math.atan2(Math.sin(o),Math.cos(o)),this.turn+=(-o/Math.max(e,.001)-this.turn)*S6(6,e),this.bank+=(x6(-this.turn*1.1,-1,1)*(this.leaving?1:x6(r/60,0,1))-this.bank)*S6(4,e),this.g*=1-S6(3,e),this.show(e,this.leaving?0:.05*x6(1-r/80,0,1),this.bank),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.u>=1){if(this.leaving){this.fresh(),this.mode=`air`,this.noAuto=5,this.safe.push({p:this.pos.clone(),f:this.fwd.clone()});return}this.mode=`ground`,this.gn.set(0,1,0),this.aim(this.dir0),this.path=null,this.bank=0,this.air=0,this.on.land?.(6)}}},E6=(e=0,t=0,n=0)=>new U(e,t,n),eb=e=>new K(e),tb=E6(),nb=E6(),rb=E6(),ib=()=>{let e=new hu;return e.setAttribute(`position`,new ba([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setAttribute(`normal`,new ba([0,0,1,0,0,1,0,0,1,0,0,1],3)),e.setIndex([0,1,2,0,2,3]),e},ab=class{mesh;n=900;at;col;next=0;p=Array.from({length:this.n},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,s0:1,s1:1,drag:1,fall:0,spin:0,a:0}));constructor(){let e=ib();this.at=new ms(new Float32Array(this.n*4),4),this.col=new ms(new Float32Array(this.n*4),4),e.setAttribute(`iAt`,this.at),e.setAttribute(`iCol`,this.col),e.instanceCount=this.n;let t=i1({name:`puffs`,transparent:!1,depthWrite:!0,side:2,vhead:`attribute vec4 iAt, iCol; varying vec4 vK; varying vec2 vQ;
`,head:`varying vec4 vK; varying vec2 vQ;
`,vert:`
      vQ = position.xy; vK = iCol; float an = fract(iCol.w) * 6.283; mat2 r = mat2(cos(an), -sin(an), sin(an), cos(an)); float nearK = smoothstep(8., 20., length(iAt.xyz - uCam)); vec2 o = r * position.xy * iAt.w * nearK; vec3 rt = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), uu = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); w = vec4(iAt.xyz + rt * o.x + uu * o.y, 1.); vN = normalize(rt * o.x / max(iAt.w, .001) + uu * o.y / max(iAt.w, .001) + cross(rt, uu) * .7);`,frag:`
      float r = length(vQ), kind = floor(vK.w); base = vK.rgb; vec3 c;
      if (kind > 1.5) { if (abs(vQ.x) > .95 || abs(vQ.y) > .62) discard; c = lit(base, normalize(vec3(.2, 1., .1)), 1., 1., vW); }
      else if (kind > .5) { if (r > 1.) discard; c = base * 1.15; }
      else { if (r + (texture(uNoise, vQ * .07 + vK.w * 7.).b - .5) * .5 > .92) discard; c = lit(base, n, 1., 1., vW); }`});this.mesh=new ds(e,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}add(e,t,n,r,i,a,o=0,s=1.5,c=0){let l=this.next=(this.next+1)%this.n,u=this.p[l],d=eb(a);Object.assign(u,{x:e.x,y:e.y,z:e.z,vx:t.x,vy:t.y,vz:t.z,life:i,max:i,s0:n,s1:r,drag:s,fall:c,a:Math.random(),spin:(Math.random()-.5)*(o===2?3:.4)}),this.col.setXYZW(l,d.r,d.g,d.b,o+u.a*.99),this.col.needsUpdate=!0}burst(e,t,n,r,i,a,o,s=0,c=2,l=0,u){for(let d=0;d<t;d++){let t=Math.random()*6.283,f=Math.random()*2-1,p=Math.sqrt(1-f*f),m=n*(.35+Math.random()*.8);tb.set(p*Math.cos(t)*m,f*m,p*Math.sin(t)*m),u&&tb.add(u),this.add(e,tb,r*(.7+Math.random()*.6),i*(.7+Math.random()*.6),a*(.6+Math.random()*.7),o[d%o.length],s,c,l)}}update(e){let t=this.at.array,n=this.col.array;for(let r=0;r<this.n;r++){let i=this.p[r];if(i.life<=0){t[r*4+3]=0;continue}i.life-=e;let a=Math.exp(-i.drag*e);i.vx*=a,i.vy=i.vy*a-i.fall*e,i.vz*=a,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.a=(i.a+i.spin*e+1)%1;let o=1-i.life/i.max,s=1-(1-o)*(1-o);t[r*4]=i.x,t[r*4+1]=i.y,t[r*4+2]=i.z,t[r*4+3]=(i.s0+(i.s1-i.s0)*s)*(o>.7?(1-o)/.3:1),n[r*4+3]=Math.floor(n[r*4+3])+i.a*.99}this.at.needsUpdate=!0,this.col.needsUpdate=!0}},ob=class{mesh;list=[];n=220;M=new G;q=new H;f=E6(0,0,1);constructor(){let e=new lc(.5,.16,1,6,1);e.rotateX(Math.PI/2),this.mesh=new Ss(e,i1({name:`shots`,frag:`float e = max(0., dot(n, normalize(uCam - vW))); vec3 c = mix(vI, vec3(1.), smoothstep(.55, .95, e) * .8); gl_FragColor = vec4(c * 1.4, 1.); return;`,vhead:`attribute vec3 aDummy;
`}),this.n),this.mesh.frustumCulled=!1,this.mesh.count=0;let t=e.attributes.position.count;e.setAttribute(`aColor`,new _a(new Float32Array(t*4).fill(1),4)),e.setAttribute(`aFx`,new _a(new Float32Array(t*2),2));for(let e=0;e<this.n;e++)this.mesh.setColorAt(e,eb(d_))}fire(e,t,n=!1,r=1.25,i=.05){this.list.length<this.n&&this.list.push({p:e.clone(),v:t.clone(),life:r,foe:n,d:i})}draw(){this.mesh.count=this.list.length,this.list.forEach((e,t)=>{this.q.setFromUnitVectors(this.f,rb.copy(e.v).normalize());let n=e.foe?9:15;this.M.compose(e.p,this.q,tb.set(e.foe?1.15:.62,e.foe?1.15:.62,n)),this.mesh.setMatrixAt(t,this.M),this.mesh.setColorAt(t,e.foe?sb:cb)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},sb=eb(`#ff3b1f`),cb=eb(d_),lb=class{n;w;keep;mesh;pos;al;pts=[];g=new so;acc=0;constructor(e,t,n,r,i=.8){this.n=e,this.w=t,this.keep=r,this.pos=new Float32Array(e*6),this.al=new Float32Array(e*2);let a=[];for(let t=0;t<e-1;t++){let e=t*2;a.push(e,e+1,e+3,e,e+3,e+2)}this.g.setIndex(a),this.g.setAttribute(`position`,new _a(this.pos,3)),this.g.setAttribute(`al`,new _a(this.al,1)),this.mesh=new ds(this.g,i1({name:`trail`,transparent:!0,depthWrite:!1,side:2,uniforms:{uC:{value:eb(n)}},vhead:`attribute float al; varying float vA;
`,head:`uniform vec3 uC; varying float vA;
`,vert:`vA = al;`,frag:`alpha = smoothstep(.02, .35, vA) * ${i.toFixed(2)}; if (alpha < .01) discard; vec3 c = uC;`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}clear(){this.pts.length=0}update(e,t,n,r){this.acc+=e;for(let t of this.pts)t.a-=e/this.keep;this.acc>.022||!this.pts.length?(this.acc=0,this.pts.unshift({p:t.clone(),a:n}),this.pts.length>this.n&&this.pts.pop()):(this.pts[0].p.copy(t),this.pts[0].a=Math.max(this.pts[0].a,n*.98));let i=this.pts.length;for(let e=0;e<this.n;e++){let t=Math.min(e,i-1),n=this.pts[t],a=this.pts[Math.min(t+1,i-1)],o=this.pts[Math.max(t-1,0)],s=Math.max(0,n.a);tb.copy(o.p).sub(a.p),nb.copy(r).sub(n.p),tb.cross(nb).normalize().multiplyScalar(this.w*Math.min(1,s*1.6)*(e?1:.5)*Math.max(.06,Math.min(1,(nb.length()-3)/15)));let c=e*6;this.pos[c]=n.p.x+tb.x,this.pos[c+1]=n.p.y+tb.y,this.pos[c+2]=n.p.z+tb.z,this.pos[c+3]=n.p.x-tb.x,this.pos[c+4]=n.p.y-tb.y,this.pos[c+5]=n.p.z-tb.z,this.al[e*2]=this.al[e*2+1]=e>=i-1?0:s}this.g.attributes.position.needsUpdate=!0,this.g.attributes.al.needsUpdate=!0}},ub=class{mesh;wind;u={uV:{value:E6()},uK:{value:0},uC:{value:eb(`#ffffff`)}};constructor(){let e=ib(),t=new Float32Array(1040);for(let e=0;e<1040;e++)t[e]=Math.random();e.setAttribute(`iS`,new ms(t,4)),e.instanceCount=260,this.u.uC.value.set(`#ffffff`),this.mesh=new ds(e,i1({name:`air`,transparent:!0,depthWrite:!1,side:2,uniforms:this.u,vhead:`attribute vec4 iS; uniform vec3 uV; uniform float uK; varying float vA; varying vec2 vQ;
`,head:`uniform vec3 uC; varying float vA; varying vec2 vQ;
`,vert:`
      vec3 box = vec3(150., 110., 150.), o = (iS.xyz + vec3(sin(uTime * .1 + iS.w * 9.), uTime * .02, cos(uTime * .09 + iS.w * 7.)) * .03) * box; vec3 at = mod(o - uCam, box) - box * .5 + uCam; vec3 dir = normalize(uV), side = normalize(cross(dir, at - uCam)); float len = mix(.28, 1. + 15. * uK, smoothstep(.05, .5, uK)) * (.6 + iS.w * .8), wd = mix(.17, .10 + .06 * uK, smoothstep(.0, .4, uK)) * (.7 + iS.w * .6);
      float d = length(at - uCam); vA = smoothstep(75., 40., d) * smoothstep(4., 14., d) * mix(.55, .30 + .55 * uK, smoothstep(0., .4, uK)); vQ = position.xy; w = vec4(at + dir * position.y * len + side * position.x * wd, 1.);`,frag:`alpha = vA * smoothstep(1., .5, abs(vQ.x) + pow(abs(vQ.y), 3.)); if (alpha < .01) discard; vec3 c = uC; gl_FragColor = vec4(c, alpha); return;`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7;let n=new hu,r=[],i=[];for(let e=0;e<=70;e++)r.push(e/70,-1,0,e/70,1,0);for(let e=0;e<70;e++){let t=e*2;i.push(t,t+1,t+3,t,t+3,t+2)}n.setAttribute(`position`,new ba(r,3)),n.setAttribute(`normal`,new ba(r.map((e,t)=>+(t%3==1)),3)),n.setIndex(i);let a=new Float32Array(64);for(let e=0;e<64;e++)a[e]=Math.random();n.setAttribute(`iS`,new ms(a,4)),n.instanceCount=16,this.wind=new ds(n,i1({name:`wind`,transparent:!0,depthWrite:!1,side:2,uniforms:this.u,vhead:`attribute vec4 iS; varying float vA, vU;
`,head:`uniform vec3 uC; varying float vA, vU;
`,vert:`
      float u = position.x, cyc = uTime * .16 + iS.w, k = fract(cyc), id = floor(cyc); vec3 h = fract(sin(vec3(iS.x + id * .37, iS.y + id * .71, iS.z + id * .13) * vec3(127.1, 311.7, 74.7)) * 43758.5); vec3 box = vec3(520., 240., 520.), at = mod(h * box * 9. - uCam, box) - box * .5 + uCam; at.y = max(at.y, 14.); float L = 90. + iS.x * 80., q = clamp((u - .52) / .26, 0., 1.), an = q * 6.283, R = 7. + iS.y * 8.;
      vec3 c0 = vec3((u - q * .26) * L + sin(an) * R, sin(u * 5.) * 3. + (1. - cos(an)) * R, sin(u * 4. + iS.z * 6.) * 5.); vec3 to = normalize(uCam - at); vU = u; float head = k * 1.5, tail = head - .42; vA = smoothstep(tail, tail + .2, u) * step(u, head) * smoothstep(300., 160., length(at - uCam)) * smoothstep(20., 60., length(at - uCam)); float wd = .55 * smoothstep(tail, head, u) * smoothstep(head, head - .04, u); w = vec4(at + c0 + normalize(cross(vec3(1., .2, 0.), to)) * position.y * wd, 1.);`,frag:`alpha = vA * .8; if (alpha < .02) discard; gl_FragColor = vec4(uC, alpha); return; vec3 c;`})),this.wind.frustumCulled=!1,this.wind.renderOrder=7}update(e,t){this.u.uV.value.copy(e),this.u.uK.value=t}},db=class{mesh;it=[];M=new G;constructor(){let e=new bc(.86,1,40,1),t=e.attributes.position.count;e.setAttribute(`aColor`,new _a(new Float32Array(t*4).fill(1),4)),e.setAttribute(`aFx`,new _a(new Float32Array(t*2),2)),this.mesh=new Ss(e,i1({name:`shock`,transparent:!0,depthWrite:!1,side:2,frag:`alpha = .85 * smoothstep(9., 30., length(vW - uCam)); if (alpha < .02) discard; gl_FragColor = vec4(vI, alpha); return; vec3 c;`}),24),this.mesh.frustumCulled=!1,this.mesh.count=0,this.mesh.renderOrder=6;for(let e=0;e<24;e++)this.mesh.setColorAt(e,eb(`#fff`))}add(e,t,n,r){this.it.length<24&&this.it.push({p:e.clone(),q:new H().setFromUnitVectors(E6(0,0,1),t.clone().normalize()),t:0,s:n,c:eb(r)})}update(e){this.it=this.it.filter(t=>(t.t+=e*2.2)<1),this.mesh.count=this.it.length,this.it.forEach((e,t)=>{let n=1-(1-e.t)**3,r=e.s*n;this.M.compose(e.p,e.q,tb.set(r,r,r*(1-e.t))),this.mesh.setMatrixAt(t,this.M),this.mesh.setColorAt(t,e.c)}),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},fb=class{c;out;a;b;lp;eg;wg;wf;noise;step=0;on=!0;start(){if(!this.c&&this.on)try{let e=this.c=new AudioContext,t=this.out=e.createGain();t.gain.value=.5;let n=e.createDynamicsCompressor();t.connect(n).connect(e.destination);let r=this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;this.lp=e.createBiquadFilter(),this.lp.type=`lowpass`,this.lp.Q.value=3,this.eg=e.createGain(),this.eg.gain.value=.075,this.lp.connect(this.eg).connect(t);let a=t=>{let n=e.createOscillator();return n.type=t,n.connect(this.lp),n.start(),n};this.a=a(`sawtooth`),this.b=a(`square`);let o=e.createBufferSource();o.buffer=r,o.loop=!0,this.wf=e.createBiquadFilter(),this.wf.type=`bandpass`,this.wf.Q.value=.6,this.wg=e.createGain(),this.wg.gain.value=0,o.connect(this.wf).connect(this.wg).connect(t),o.start()}catch{this.c=void 0}}toggle(){return this.on=!this.on,this.on&&this.start(),this.c&&this.out.gain.setTargetAtTime(this.on?.5:0,this.c.currentTime,.05),this.on}engine(e,t,n){let r=this.c;if(!r)return;let i=r.currentTime,a=38+e*.52+(t?22:0);this.a.frequency.setTargetAtTime(a,i,.08),this.b.frequency.setTargetAtTime(a*.502,i,.08),this.lp.frequency.setTargetAtTime(220+e*5+(t?700:0),i,.1);let o=Math.min(1,Math.max(0,(e-50)/130));this.wg.gain.setTargetAtTime(.03+o*o*.55+n*.1,i,.1),this.wf.frequency.setTargetAtTime(380+o*1500+n*300,i,.1)}tone(e,t,n,r,i=`triangle`,a=0){let o=this.c;if(!o||!this.on)return;let s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(Math.max(20,t),s+n),l.gain.setValueAtTime(r,s),l.gain.exponentialRampToValueAtTime(.001,s+n),c.connect(l).connect(this.out),c.start(s),c.stop(s+n)}hiss(e,t,n,r=`bandpass`,i=e){let a=this.c;if(!a||!this.on)return;let o=a.currentTime,s=a.createBufferSource(),c=a.createBiquadFilter(),l=a.createGain();s.buffer=this.noise,c.type=r,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(40,i),o+t),l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(.001,o+t),s.connect(c).connect(l).connect(this.out),s.start(o,Math.random()),s.stop(o+t)}gun(){this.tone(210,60,.07,.26,`square`),this.hiss(2600,.06,.32)}hit(){this.tone(1500,900,.05,.16,`square`)}pop(){this.tone(700,1500,.07,.3,`sine`),this.hiss(1800,.16,.5,`highpass`)}boom(){this.tone(120,34,.7,.8,`sine`),this.hiss(700,.8,.9,`lowpass`,90)}knock(){this.tone(170,50,.22,.7,`triangle`),this.hiss(500,.2,.6,`lowpass`,120)}boost(){this.hiss(300,.7,.7,`bandpass`,2400),this.tone(90,260,.4,.3,`sawtooth`)}roll(){this.hiss(700,.4,.35,`bandpass`,2e3)}ring(){let e=523*2**([0,2,4,7,9,12][this.step++%6]/12);this.tone(e,e,.3,.28),this.tone(e*1.5,e*1.5,.5,.22,`triangle`,.08)}found(){[0,4,7,12].forEach((e,t)=>this.tone(440*2**(e/12),440*2**(e/12),.35,.24,`triangle`,t*.09))}land(){this.hiss(2400,.12,.5,`bandpass`,900),this.tone(240,120,.14,.25,`triangle`)}quack(){for(let e of[0,.16])this.tone(620,380,.13,.3,`sawtooth`,e),this.tone(930,560,.12,.12,`square`,e)}crash(){this.tone(150,38,.4,.9,`triangle`),this.hiss(1400,.45,.8,`lowpass`,140),this.tone(1900,500,.09,.16,`square`,.03)}dent(){this.tone(210,80,.16,.5,`triangle`),this.hiss(900,.16,.45,`lowpass`,200)}bits(){[0,.12,.22,.36].forEach(e=>{this.tone(420-e*500,90,.12,.3,`square`,e)}),this.boom()}wood(){this.tone(620,260,.08,.35,`triangle`),this.tone(980,480,.05,.16,`square`)}portal(){this.tone(110,880,1.1,.32,`sine`),this.tone(165,1320,1.1,.16,`triangle`,.05),this.hiss(300,1.3,.8,`bandpass`,4200)}tick(e=!1){this.tone(e?1320:880,e?1320:880,.1,.28,`square`)}win(){[0,4,7,12,7,12,16].forEach((e,t)=>this.tone(523*2**(e/12),523*2**(e/12),.3,.26,`triangle`,t*.1))}empty(){this.tone(190,90,.22,.3,`square`)}whale(){this.tone(120,230,.9,.3,`sine`),this.tone(230,140,.8,.25,`sine`,.8)}life(e,t){if(e===`toot`)for(let e of[0,.34])this.tone(620,600,e?.5:.22,.1*t,`triangle`,e),this.tone(784,760,e?.5:.22,.08*t,`triangle`,e);else if(e===`thud`)this.tone(130,50,.18,.4*t),this.hiss(500,.14,.25*t,`lowpass`,120);else if(e===`stamp`)this.tone(170,60,.12,.42*t),this.hiss(1500,.06,.2*t);else if(e===`hop`)this.tone(420,300,.06,.14*t);else if(e===`horn`)for(let e of[0,.2])this.tone(392,388,.12,.07*t,`square`,e),this.tone(494,490,.12,.05*t,`square`,e)}far(){this.tone(80,30,.9,.6,`sine`),this.hiss(300,.9,.5,`lowpass`,60)}},pb=Z(0,1,0),mb=()=>Math.random()-.5,hb=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),gb=(e,t)=>1-Math.exp(-e*t),_b=e=>e[Math.floor(Math.random()*e.length)],vb=[`#2c2630`,`#463f4c`,`#5a5264`],yb=new G,bb=new H,xb=Z(),Sb=Z(),Cb=[`tail`,`head`,`dive`,`pincer`,`ambush`,`ram`],wb={f1:{s:1.2,hp:6,v:64,min:46,max:84,turn:.95,reach:330,spread:.03,gap:.17,burst:5,rest:2.4,look:75,dmg:.04,tint:`#d8452e`,plans:[`head`,`tail`,`tail`],missile:0,nerve:1.7,trail:`#ffffff`},f2:{s:1.2,hp:11,v:96,min:66,max:138,turn:1.15,reach:430,spread:.021,gap:.1,burst:8,rest:1.9,look:150,dmg:.045,tint:`#7f93a6`,plans:[`tail`,`dive`,`pincer`,`bait`],missile:11,nerve:.9,trail:`#ffc27a`},f3:{s:1.25,hp:15,v:102,min:40,max:152,turn:1.4,reach:460,spread:.013,gap:.08,burst:9,rest:1.6,look:210,dmg:.05,tint:`#6a4fb0`,plans:[`ambush`,`tail`,`ambush`,`dive`],missile:15,nerve:.6,trail:`#b48cff`}},Tb=[{of:[`f1`,`f1`],at:2,hands:1,gap:4,say:`Two old planes. Get behind them.`},{of:[`f1`,`f1`,`f1`,`f1`],at:3,hands:1,gap:6,say:`More of them, one after the other.`},{of:[`f2`,`f2`,`f2`,`f2`],at:2,hands:2,gap:7,say:`Jets. Roll when a missile comes.`},{of:[`f2`,`f2`,`f1`,`f2`,`f2`,`f2`],at:3,hands:2,gap:7,say:`One plays bait, the other comes from behind.`},{of:[`f3`,`f3`,`f3`,`f3`,`f3`],at:3,hands:2,gap:6,say:`Stealth jets. The map does not show them.`},{of:[`f3`,`f2`,`f3`,`f2`,`f3`,`f2`],at:3,hands:2,gap:7,say:`Lead them through the islands.`},{of:[`f1`,`f3`,`f2`,`f1`,`f3`,`f2`,`f3`,`f3`],at:4,hands:3,gap:5,say:`Everything they have left.`},{of:[],at:0,hands:2,gap:24,say:`The fortress. Shoot the four engines.`}],Eb=Tb.length,e8=class{kind;d;pos=Z();vel=Z();fwd=Z(0,0,-1);up=Z(0,1,0);right=Z(1,0,0);g=new ni;skin;hp;speed;mode=`join`;t=0;load=0;cool=2+Math.random();shots=0;mis;side=Math.random()<.5?-1:1;roll=0;nose=0;stage=0;gone=!1;seat;trail;gunT=0;avoid=Z();scan=Math.random()*.1;smoke=0;prop=null;heat=0;calm=2;last=8;rolling=0;whirl=mb()*7;rammed=!1;ran=!1;hint=null;constructor(e,t,n){this.kind=e,this.d=t;let r=wb[e];this.seat=n,this.hp=r.hp,this.speed=r.v,this.mis=r.missile*(.5+Math.random()*.5),this.skin=o1(r.tint);let i=new ds(Q.war[e].geo,this.skin);if(i.layers.enable(1),this.g.add(i),this.g.scale.setScalar(r.s),e===`f1`){let e=this.prop=new ds(Q.war.f1p.geo,this.skin);e.position.copy(Q.war.f1p.pivot),this.g.add(e)}this.trail=new lb(26,e===`f1`?.22:.42,r.trail,.8,e===`f1`?.5:.8),t.g.view.scene.add(this.g,this.trail.mesh)}get K(){return wb[this.kind]}get attacking(){return Cb.includes(this.mode)}get hidden(){return this.kind===`f3`&&!this.shots&&this.pos.distanceTo(this.d.g.fl.pos)>420}go(e,t=9){this.mode=e,this.t=0,this.stage=0,this.last=t,(e===`break`||e===`away`)&&(this.side=Math.random()<.5?-1:1)}place(e,t){this.pos.copy(e),this.fwd.copy(t).normalize(),this.up.copy(pb),this.basis(),this.vel.copy(this.fwd).multiplyScalar(this.speed)}basis(){this.right.crossVectors(this.fwd,this.up),this.right.lengthSq()<1e-4&&this.right.set(1,0,0),this.right.normalize(),this.up.crossVectors(this.right,this.fwd).normalize()}at(e,t){e.copy(t).sub(this.pos).normalize()}plan(){let e=this.d,t=e.list.filter(e=>e!==this&&e.mode!==`fall`),n=t.filter(e=>e.attacking).length;if(this.cool>0||n>=e.hands)return;let r=_b(this.K.plans);if(r===`bait`&&!t.length&&(r=`tail`),this.go(r,r===`bait`?9:this.kind===`f1`?8:11),r===`bait`){let e=t.find(e=>!e.attacking&&e.mode===`join`);e&&(e.cool=0,e.go(`ambush`,13))}}rest(){this.go(`join`),this.cool=this.kind===`f1`?3.5:this.kind===`f2`?2.4:1.6}scared(e){let t=this.d.g,n=t.fl,r=t.aimTo?.foe===this&&this.pos.distanceTo(n.pos)<480;if(this.heat=r?this.heat+e*(t.firing?1.4:1):Math.max(0,this.heat-e),this.calm-=e,this.heat<this.K.nerve||this.calm>0||[`break`,`cobra`,`launch`,`fall`,`leave`,`ram`].includes(this.mode))return;this.heat=0;let i=this.pos.distanceTo(n.pos);this.kind===`f1`?(this.calm=6,this.go(`break`,1.5)):this.kind===`f2`?(this.calm=4.5,this.rolling=1,this.go(`break`,1.7)):(this.calm=4.5,i<280&&n.speed>50?this.go(`cobra`,1.5):(this.rolling=1,this.go(`break`,1.4)))}step(e){let t=this.K,n=this.d,r=n.g.fl,i=n.w;if(this.t+=e,this.cool-=e,this.mis-=e,this.mode===`fall`)return this.fall(e);let a=r.pos.clone().sub(this.pos),o=a.length(),s=1-this.hp/t.hp,c=Z(),l=Math.min(.9,o/430),u=r.pos.clone().addScaledVector(r.vel,l),d=t.v,f=1,p=1.1;switch(a.divideScalar(Math.max(1,o)),this.scared(e),this.kind===`f1`&&s>.6&&!this.ran&&this.mode!==`leave`&&(this.ran=!0,this.go(`run`,6)),this.kind===`f3`&&s>.7&&!this.rammed&&r.mode===`air`&&o<600&&this.mode!==`leave`&&(this.rammed=!0,this.go(`ram`,7),n.g.sound.tick(!0)),this.mode!==`launch`&&this.mode!==`leave`&&(n.hush>0||r.mode===`ground`||r.mode===`auto`)&&this.attacking&&this.rest(),this.mode){case`launch`:c.copy(this.fwd).setY(this.t<.9?.02:.34),d=t.v*1.05,this.t>2.8&&this.rest();break;case`join`:{let e=n.t*.16*this.side+this.seat*2.2,i=r.mode===`air`?330+this.seat%3*50:300;this.at(c,Sb.set(r.pos.x+Math.cos(e)*i,Math.max(90,r.pos.y+50+this.seat%3*24),r.pos.z+Math.sin(e)*i)),d=hb(r.speed+(o-330)*.3,t.min,t.max),this.plan();break}case`head`:this.stage?(this.at(c,u),o<95&&this.go(`away`,2.4)):(this.at(c,Sb.copy(r.pos).addScaledVector(r.fwd,520)),d=t.max,(this.t>5||a.dot(r.fwd)<-.4&&o>240)&&(this.stage=1));break;case`tail`:case`pincer`:case`dive`:case`ambush`:{if(!this.stage&&this.mode!==`tail`){let e=this.mode,n=Sb.copy(r.pos);e===`pincer`?n.addScaledVector(r.right,this.side*300).addScaledVector(r.fwd,60).add(Z(0,40,0)):e===`dive`?n.addScaledVector(r.fwd,-140).add(Z(0,210,0)):n.addScaledVector(r.fwd,-390).add(Z(0,60,0)),d=t.max,(n.distanceTo(this.pos)<130||this.t>7)&&(this.stage=1,this.t=0),this.at(c,n);break}let e=u.clone();o>280&&this.mode!==`dive`&&e.addScaledVector(r.fwd,-Math.min(130,o*.3)),this.at(c,e),d=this.mode===`dive`?t.max:hb(r.speed+(o-130)*.4,t.min,t.max),o<34||o<130&&this.fwd.dot(a)<0?this.go(`away`,this.kind===`f3`?1.6:2.5):this.mode===`dive`&&o<90&&(this.go(`away`,2.2),this.stage=1);break}case`bait`:this.at(c,Sb.copy(r.pos).addScaledVector(r.fwd,230).addScaledVector(r.right,Math.sin(this.t*1.5)*70).add(Z(0,Math.sin(this.t)*24,0))),d=hb(r.speed+(240-o)*.5,t.min,t.max);break;case`away`:c.copy(this.fwd).addScaledVector(this.right,this.side*.5).setY(this.stage?.7:.12),d=t.max;break;case`break`:c.copy(this.fwd).addScaledVector(this.right,this.side*1.6).add(Z(0,.3,0)),f=1.5,d=t.max*.85;break;case`cobra`:c.copy(this.fwd),d=30,p=3.4;break;case`run`:this.at(c,Sb.copy(this.pos).multiplyScalar(2).sub(r.pos)),c.addScaledVector(this.right,Math.sin(this.t*2)*.4),d=t.max;break;case`ram`:if(this.at(c,r.pos.clone().addScaledVector(r.vel,o/Math.max(60,this.speed))),d=t.max*1.05,p=1.6,f=.8,o<10)return n.g.hit(.22,r.pos),n.kill(this,`Rammed you`,0);break;case`leave`:c.copy(a).negate().setY(.35),d=t.max*1.2,(this.t>5||o>1500)&&(this.gone=!0)}if(this.t>this.last&&![`launch`,`join`,`leave`].includes(this.mode)&&(this.mode===`cobra`?(this.go(`tail`,7),this.cool=.2):(this.mode===`away`||this.mode===`break`)&&n.list.filter(e=>e.attacking).length<n.hands&&this.kind!==`f1`?this.go(`tail`,8):this.rest()),(this.scan-=e)<0){this.scan=.11;let e=t.look*(this.attacking?.36:1.5),n=i.ahead(this.pos,this.fwd,e);this.hint=n?n.n.clone().add(Z(0,.55,0)).normalize().multiplyScalar((this.attacking?1.1:1.8)*(1-n.d/e)+.2):null}this.avoid.lerp(this.hint??Sb.set(0,0,0),gb(this.hint?8:2.5,e)),c.normalize().add(this.avoid);for(let e of n.list)e!==this&&e.pos.distanceToSquared(this.pos)<900&&c.addScaledVector(Sb.copy(this.pos).sub(e.pos).normalize(),.5);let m=this.kind===`f1`?22:30;this.pos.y<m+30&&this.mode!==`launch`&&(c.y=Math.max(c.y,(m+30-this.pos.y)/40)),this.pos.y>900&&(c.y=Math.min(c.y,-.2)),c.normalize();let h=this.fwd.angleTo(c),g=Math.min(h,t.turn*f*e*hb(1.5-this.speed/260,.8,1.4));h>.001&&(xb.crossVectors(this.fwd,c),xb.lengthSq()<1e-6&&xb.copy(this.up),this.fwd.applyAxisAngle(xb.normalize(),g).normalize());let _=g/Math.max(e,.001);this.load+=(_-this.load)*gb(5,e);let v=Sb.copy(c).addScaledVector(this.fwd,-c.dot(this.fwd));v.lengthSq()>1e-5&&v.normalize(),this.up.lerp(v.multiplyScalar(this.load*2.3).add(pb).normalize(),gb(4.5,e)),this.basis(),this.speed+=(d-this.speed)*gb(p,e)-this.load*this.speed*.16*e,this.speed=Math.max(28,this.speed),this.vel.copy(this.fwd).multiplyScalar(this.speed),this.rolling>0&&(this.rolling=Math.max(0,this.rolling-e/.8),this.vel.addScaledVector(this.right,this.side*44*Math.sin(this.rolling*Math.PI))),this.roll=this.rolling*Math.PI*2*this.side,this.nose+=((this.mode===`cobra`&&this.t<1?1.25:0)-this.nose)*gb(5,e);let y=this.vel.length()*e,b=this.mode===`launch`&&this.t<1.2?null:i.cast(this.pos,Sb.copy(this.vel).normalize(),y+3);if(this.pos.addScaledVector(this.vel,e),b)return n.kill(this,`Lured into the rock`,150);if(this.pos.y<2)return n.kill(this,`Into the sea`,120);this.guns(e,o),this.wear(e,s),this.pose(e)}guns(e,t){let n=this.K,r=this.d,i=r.g.fl;if(!this.attacking||i.mode!==`air`||r.hush>0||this.mode===`ram`){this.shots=0;return}let a=i.pos.clone().addScaledVector(i.vel,t/430),o=Sb.copy(a).sub(this.pos).angleTo(this.fwd);if(n.missile&&this.mis<=0&&t>190&&t<640&&o<.3&&r.rockets.length<(r.round>5?2:1)&&(this.mis=n.missile*(.8+Math.random()*.5),r.rocket(this.pos.clone().addScaledVector(this.up,-2),this.fwd,this.speed)),this.shots<=0){if(this.cool<=0&&t<n.reach&&o<.13)this.shots=n.burst;else return}if((this.gunT-=e)>0||(this.gunT=n.gap,--this.shots<=0&&(this.cool=n.rest*(.8+Math.random()*.5)),o>.3))return;let s=this.pos.clone().addScaledVector(this.fwd,8).addScaledVector(this.right,this.shots%2?2:-2),c=a.sub(s).normalize().add(Z(mb(),mb(),mb()).multiplyScalar(n.spread*2));r.g.shots.fire(s,c.multiplyScalar(430),!0,1.6,n.dmg),r.g.puffs.add(s,this.vel,1,.2,.08,Y[0],1,0),r.g.sound.hit()}wear(e,t){let n=this.skin.uniforms.uWear;if(n.value+=(t-n.value)*gb(6,e),this.smoke-=e,t>.34&&this.smoke<=0){let e=t>.7;this.smoke=e?.035:.09;let n=this.pos.clone().addScaledVector(this.fwd,-2).add(Z(mb(),.6,mb()));this.d.g.puffs.add(n,this.vel.clone().multiplyScalar(.45).add(Z(mb()*6,9,mb()*6)),e?.7:.4,e?3.4:2,e?1.4:1,e?_b(Math.random()<.35?Y:vb):`#b4aeb6`,0,1.1,-4),e&&Math.random()<.4&&this.d.g.puffs.add(n,this.vel.clone().multiplyScalar(.8),.9,.3,.25,Y[0],1,1)}}pose(e){this.g.position.copy(this.pos),this.g.quaternion.setFromRotationMatrix(yb.makeBasis(this.right,this.up,xb.copy(this.fwd).negate())),this.roll&&this.g.quaternion.multiply(bb.setFromAxisAngle(xb.set(0,0,1),this.roll)),this.nose>.01&&this.g.quaternion.multiply(bb.setFromAxisAngle(xb.set(1,0,0),this.nose)),this.prop&&(this.prop.rotation.z+=e*38);let t=this.d.g.view.cam.position;this.trail.update(e,Sb.copy(this.pos).addScaledVector(this.fwd,-6),this.kind===`f1`?hb(this.load*1.2-.5):.35+hb((this.speed-90)/60)*.6,t)}fall(e){this.vel.y-=26*e,this.vel.multiplyScalar(1-.12*e),this.pos.addScaledVector(this.vel,e),this.fwd.lerp(Sb.copy(this.vel).normalize(),gb(2,e)).normalize(),this.up.applyAxisAngle(this.fwd,this.whirl*e),this.basis(),this.wear(e,.95),this.pose(e),(this.d.w.cast(this.pos,Sb.copy(this.vel).normalize(),this.vel.length()*e+3)||this.pos.y<2||this.t>4)&&this.d.burst(this)}},t8=class{d;g=new ni;pos=Z();vel=Z();fwd=Z(0,0,-1);skin=o1(`#8e2f38`);bits=[];t=0;down=0;bank=0;salvo=8;esc=16;smoke=0;bumpT=0;pop=0;constructor(e){this.d=e;let t=new ds(Q.war.boss.geo,this.skin);t.layers.enable(1),this.g.add(t),this.g.scale.setScalar(1.25);for(let e of[`b0`,`b1`,`b2`,`b3`,`t0`,`t1`,`t2`]){let t=new ds(Q.war[e].geo,e[0]===`b`?this.skin:y1()),n=e[0]===`b`,r=n?44:24;t.layers.enable(1),t.position.copy(Q.war[e].pivot),this.g.add(t),this.bits.push({n:e,o:t,hp:r,full:r,r:n?7.5:5.5,pos:Z(),engine:n,dead:!1,shots:0,cool:3+Math.random()*3})}e.g.view.scene.add(this.g)}get engines(){return this.bits.filter(e=>e.engine&&!e.dead).length}step(e){let t=this.d,n=t.g.fl;if(this.t+=e,this.down)return this.sink(e);let r=this.engines,i=r<=2,a=Math.floor(this.t/40)%2?1:-1,o=this.t*.07*a,s=Sb.set(n.pos.x+Math.cos(o)*210,hb(n.pos.y+45,250,520),n.pos.z+Math.sin(o)*210).sub(this.pos),c=s.clone().setY(0).normalize(),l=t.w.ahead(this.pos.clone().add(Z(0,-14,0)),this.fwd,330),u=this.fwd.x*c.z-this.fwd.z*c.x,d=hb(-u*1.4-(this.fwd.dot(c)<-.3?Math.sign(u||1)*.6:0),-1,1)*(i?.24:.17);this.fwd.applyAxisAngle(pb,d*e).normalize(),this.bank+=(d*1.5-this.bank)*gb(1,e);let f=l?26:hb(s.y*.12,-12,14),p=i?58:48;this.vel.copy(this.fwd).multiplyScalar(p),this.vel.y=f,this.pos.addScaledVector(this.vel,e),this.g.position.copy(this.pos),this.g.rotation.set(f*.006,Math.atan2(-this.fwd.x,-this.fwd.z),this.bank,`YXZ`),this.g.updateMatrixWorld(!0);for(let t of this.bits)t.o.getWorldPosition(t.pos),t.engine&&!t.dead&&(t.o.rotation.z+=e*9);let m=this.skin.uniforms.uWear;if(m.value+=((1-r/4)*.75-m.value)*gb(2,e),this.guns(e,i),this.fire(e),this.touch(e),t.hush<=0&&n.mode===`air`&&this.pos.distanceTo(n.pos)<900&&(this.salvo-=e)<=0){this.salvo=i?7:11;for(let e=0;e<(i?3:2);e++)t.rocket(this.pos.clone().add(Z(mb()*40,-9,mb()*20)),this.fwd.clone().add(Z(mb()*1.4,-.5,mb()*1.4)).normalize(),70)}(this.esc-=e)<=0&&(this.esc=26,t.list.length<2&&t.spawn(i?`f2`:`f1`,this.pos.clone().add(Z(0,-18,0)),this.fwd).go(`launch`))}guns(e,t){let n=this.d,r=n.g.fl;for(let i of this.bits){if(i.engine||i.dead)continue;let a=r.pos.clone().sub(i.pos),o=a.length(),s=a.clone().transformDirection(yb.copy(this.g.matrixWorld).invert()),c=i.n===`t1`?s.y<.22:s.y>-.22;if(c&&(i.o.rotation.y+=Math.atan2(Math.sin(Math.atan2(-s.x,-s.z)-i.o.rotation.y),Math.cos(Math.atan2(-s.x,-s.z)-i.o.rotation.y))*gb(3,e)),i.cool-=e,!c||o>620||n.hush>0||r.mode!==`air`||i.cool>0)continue;i.shots<=0&&(i.shots=t?11:8),i.cool=.13,--i.shots<=0&&(i.cool=(t?1.5:2.4)+Math.random());let l=r.pos.clone().addScaledVector(r.vel,o/380).sub(i.pos).normalize(),u=i.pos.clone().addScaledVector(l,8);l.add(Z(mb(),mb(),mb()).multiplyScalar(.045)),n.g.shots.fire(u,l.multiplyScalar(380),!0,1.9,.045),n.g.puffs.add(u,this.vel,1.6,.3,.1,Y[0],1,0),n.g.sound.hit()}}fire(e){if(!((this.smoke-=e)>0)){this.smoke=.045;for(let e of this.bits)e.dead&&this.d.g.puffs.add(e.pos.clone().add(Z(mb()*3,1,mb()*3)),this.vel.clone().multiplyScalar(.4).add(Z(mb()*6,8,mb()*6)),1.6,e.engine?7:4,1.7,_b(Math.random()<.4?Y:vb),0,1,-4)}}touch(e){this.bumpT-=e;let t=this.d.g.fl;if(this.bumpT>0||t.mode!==`air`)return;let n=this.g.worldToLocal(t.pos.clone()),r=Math.hypot(n.x,n.y)<9&&Math.abs(n.z)<50,i=Math.abs(n.x)<46&&Math.abs(n.y)<4.5&&Math.abs(n.z)<13;if(!r&&!i)return;this.bumpT=1.2;let a=Z(r?Math.sign(n.x)*.6:0,n.y<0?-1:1,0).normalize().transformDirection(this.g.matrixWorld);t.pos.addScaledVector(a,7),this.d.g.hit(.12,t.pos),t.aim(t.fwd.clone().addScaledVector(a,.9).normalize())}armour(e,t){let n=this.g.worldToLocal(t.clone());return Math.hypot(n.x,n.y)<7&&Math.abs(n.z)<48}hurt(e,t){let n=this.d.g;if(e.dead||this.down||(n.hud.hit(),n.sound.hit(),n.puffs.burst(t,3,18,.5,1.2,.3,[Y[0],`#ffffff`],1),--e.hp>0))return;if(e.dead=!0,n.sound.boom(),n.shake=Math.max(n.shake,.8),n.shock.add(e.pos,n.fl.fwd,50,Y[0]),n.puffs.burst(e.pos,30,46,2,8,1.4,[...Y,...vb],0,1.6,3,this.vel),n.puffs.burst(e.pos,20,60,.6,1,1.6,[`#8e2f38`,`#cfc4b4`],2,1,22),n.fl.give(.5),n.fl.hp=Math.min(1,n.fl.hp+.12),!e.engine){e.o.visible=!1,n.trick(`Gun tower down`,150);return}n.trick(`Engine down`,250);let r=this.engines;r?n.hud.say(r===1?`One engine left`:`${r} engines left`,r===2?`It is angry now.`:``,2.2):(this.down=.01,n.hud.say(`It is falling`,`Get away from it.`,3),this.d.calmDown())}sink(e){this.down+=e;let t=this.d.g,n=this.down;this.vel.multiplyScalar(1-.1*e),this.vel.y-=13*e,this.pos.addScaledVector(this.vel,e),this.g.position.copy(this.pos),this.g.rotation.x=Math.max(-.55,-.1*n),this.g.rotation.z+=e*.16,this.g.updateMatrixWorld(!0);for(let e of this.bits)e.o.getWorldPosition(e.pos);if(this.fire(e),(this.pop-=e)<=0){this.pop=.22+Math.random()*.2;let e=Z(mb()*60,mb()*6,mb()*80).applyMatrix4(this.g.matrixWorld);t.puffs.burst(e,12,34,2,8,1.1,[...Y,...vb],0,1.6,2,this.vel),t.shock.add(e,t.fl.fwd,30,Y[1]),t.sound.far(),t.shake=Math.max(t.shake,hb(1-e.distanceTo(t.fl.pos)/900)*.6)}if(!(this.pos.y>4&&n<11)){t.flash=.85,t.sound.boom(),t.sound.bits(),t.shake=1.2;for(let e=0;e<6;e++)t.splash(this.pos.clone().add(Z(mb()*90,0,mb()*90)),9,2);t.puffs.burst(this.pos,60,80,4,14,2.4,[...Y,...vb],0,1,2),t.shock.add(this.pos,pb,240,Y[0]),t.shock.add(this.pos,pb,150,`#ffffff`),this.d.win()}}free(){this.g.removeFromParent(),this.skin.dispose()}},n8=class{g;on=!1;round=1;hands=1;t=0;list=[];rockets=[];boss=null;downs=0;won=!1;hush=0;w;queue=[];next=0;pause=0;seat=0;rise=0;solid=!1;beep=0;leaving=[];constructor(e){this.g=e;let t=Number(new URLSearchParams(location.search).get(`round`));t>=1&&t<=Eb&&(this.round=t)}toggle(){this.on?this.end(`Dogfight over`,`${this.downs} plane${this.downs===1?``:`s`} down. Press ${this.g.touch?`the button`:`G`} to go on with round ${this.round}.`):this.start()}start(){let e=this.g;this.on||e.state!==`fly`||(this.w=e.world,this.on=!0,this.t=0,this.downs=0,this.won=!1,e.target=null,e.game&&(e.game=null,e.world.raceNext(-1)),e.show&&e.hide(),this.w.ship.visible||this.dock(),this.pause=2.2,this.hush=3,e.sound.far(),e.hud.say(`Dogfight`,`Round ${this.round} of ${Eb}`,2.2))}dock(){let e=this.w=this.g.world,t=this.g.fl,n=e.ship,r=Z(t.pos.x,0,t.pos.z),i=r.length()>e.spec.edge*.6?r.clone().normalize():Z(t.fwd.x,0,t.fwd.z).normalize(),a=Math.max(e.spec.edge+420,r.length()+900);n.visible=!0,n.position.copy(i.multiplyScalar(a)).setY(-70),n.rotation.y=Math.atan2(n.position.x,n.position.z)+.5,this.rise=0,this.solid=!1,this.g.sound.far()}sinkShip(){let e=this.w;e?.ship.visible&&!this.on&&(e.ship.visible=!1,e.solids=e.solids.filter(t=>t.mesh!==e.hull),this.solid=!1)}end(e=``,t=``){if(this.on){this.on=!1,this.queue=[];for(let e of this.list)e.mode!==`fall`&&e.go(`leave`);this.leaving.push(...this.list),this.list=[];for(let e of this.rockets)e.o.removeFromParent();this.rockets=[],this.boss?.free(),this.boss=null,e&&this.g.hud.say(e,t,4)}}calmDown(){for(let e of this.rockets)e.lost=!0;for(let e of this.list)e.go(`leave`);this.leaving.push(...this.list),this.list=[]}clear(){this.end();for(let e of this.leaving)this.free(e);this.leaving=[],this.sinkShip()}win(){let e=this.g;this.won=!0,this.end(),this.round=1,e.found.add(`boss`),e.keep(),e.sound.win(),e.trick(`Fortress down`,2e3),e.fl.hp=1,e.fl.give(1),e.puffs.burst(e.fl.pos,40,40,.6,1.1,2.4,[`#ffbe1a`,`#ff8433`,`#ffffff`,`#5fc8f0`],2,1.2,8,e.fl.vel),e.hud.say(`You won`,`All eight rounds, and the fortress is on the sea floor.`,6)}spawn(e,t,n){let r=this.g,i=r.fl,a=this.w.ship,o=new e8(e,this,this.seat++);if(t&&n)o.place(t,n);else if(a.visible&&this.rise>2&&a.position.distanceTo(i.pos)<1500){let e=Z(0,0,-1).applyAxisAngle(pb,a.rotation.y),t=Z(-8+mb()*10,24.5,40).applyAxisAngle(pb,a.rotation.y).add(a.position);o.speed=40,o.place(t,e),o.go(`launch`),r.puffs.burst(t,12,14,1.5,6,1,[`#ffffff`,b_.cloud[0]],0,2),r.sound.roll()}else{let e=a.position.clone().setY(0).sub(Z(i.pos.x,0,i.pos.z)).normalize().applyAxisAngle(pb,mb()*1.2),t=i.pos.clone().addScaledVector(e,850);t.y=Math.max(170,i.pos.y+50),this.w.clear(t,14),o.place(t,e.negate())}return this.list.push(o),o}rocket(e,t,n){let r=new ds(Q.war.missile.geo,y1());r.scale.setScalar(2.4),this.g.view.scene.add(r),this.rockets.push({o:r,p:e.clone(),v:t.clone().normalize(),speed:Math.max(80,n),t:0,lost:!1,puff:0}),this.g.sound.boost(),this.g.hud.warn(1.4)}free(e){e.g.removeFromParent(),e.trail.mesh.removeFromParent(),e.trail.mesh.geometry.dispose(),e.skin.dispose()}kill(e,t,n){if(e.mode===`fall`)return;let r=this.g;this.downs++,r.fl.give(.5),r.fl.hp=Math.min(1,r.fl.hp+(t===`Rammed you`?0:.07)),n&&this.on&&r.trick(t,n),e.hp=0;let i=t!==`Shot down`;e.go(`fall`),i||Math.random()<.35?this.burst(e):(r.sound.boom(),r.puffs.burst(e.pos,14,26,1,4,.8,[...Y,...vb],0,2,0,e.vel.clone().multiplyScalar(.5)),r.shock.add(e.pos,r.fl.fwd,22,Y[0]))}burst(e){if(e.gone)return;e.gone=!0;let t=this.g,n=hb(1-e.pos.distanceTo(t.fl.pos)/420);t.sound.boom(),t.shake=Math.max(t.shake,n*1.1),t.shock.add(e.pos,t.fl.fwd,40,Y[0]),t.puffs.burst(e.pos,22,40,1.4,6,1.1,[...Y,...vb],0,1.8,2,e.vel.clone().multiplyScalar(.25)),t.puffs.burst(e.pos,18,50,.5,.9,1.7,[e.K.tint,`#e8e2d8`,`#9198a4`],2,1,22,e.vel.clone().multiplyScalar(.3)),t.puffs.burst(e.pos,10,60,.4,.1,.5,[Y[0],`#ffffff`],1,1,14),e.pos.y<8&&t.splash(e.pos.clone(),5,1)}p1=[];get prey(){return this.p1}blips(){let e=[];if(!this.on)return e;for(let t of this.list)t.mode!==`fall`&&!t.hidden&&e.push({pos:t.pos,kind:t.mode===`ram`?`ram`:`foe`});if(this.boss&&!this.boss.down)for(let t of this.boss.bits)t.dead||e.push({pos:t.pos,kind:t.engine?`foe`:`part`});for(let t of this.rockets)t.lost||e.push({pos:t.p,kind:`missile`});return e}get line(){if(this.boss){let e=this.boss.engines;return[`Fortress`,e?`${e} engine${e>1?`s`:``} left`:`Falling`]}let e=this.list.filter(e=>e.mode!==`fall`).length+this.queue.length;return[`Round ${this.round}`,this.pause>0?`Get ready`:`${e} plane${e===1?``:`s`} left`]}update(e){let t=this.g,n=t.fl;if(this.leaving=this.leaving.filter(t=>(t.step(e),!t.gone||(this.free(t),!1))),this.ship(e),!this.on)return;this.t+=e,this.hush-=e,t.state!==`fly`&&(this.hush=Math.max(this.hush,3.2)),this.hands=Tb[this.round-1].hands,this.pause>0&&t.state===`fly`&&(this.pause-=e)<=0&&this.begin();let r=Tb[this.round-1];this.queue.length&&this.list.length<r.at&&(this.next-=e)<=0&&(this.spawn(this.queue.shift()),this.next=r.gap);for(let t of[...this.list])t.step(e);if(this.list=this.list.filter(e=>!e.gone||(this.free(e),!1)),this.fly(e),this.boss?.step(e),!this.on)return;this.p1=this.list.filter(e=>e.mode!==`fall`&&e.mode!==`leave`).map(e=>({pos:e.pos,vel:e.vel,r:7.5,foe:e,hurt:n=>{t.hud.hit(),t.sound.hit(),t.puffs.burst(n,3,16,.3,.9,.3,[Y[0],`#ffffff`],1,2,0,e.vel),--e.hp<=0&&this.kill(e,`Shot down`,100)}}));let i=this.boss;if(i&&!i.down)for(let e of i.bits)e.dead||this.p1.push({pos:e.pos,vel:i.vel,r:e.r,hurt:t=>i.hurt(e,t)});if(!this.boss&&this.pause<=0&&!this.queue.length&&!this.list.length&&t.state===`fly`){t.best.fight=Math.max(t.best.fight??0,this.round);try{localStorage.setItem(`sky-best`,JSON.stringify(t.best))}catch{}this.round++,this.pause=5.5,n.hp=Math.min(1,n.hp+.3),n.give(1),t.sound.win(),t.hud.say(`Round won`,this.round===Eb?`Something big is coming.`:`More are on their way.`,2.6)}}begin(){let e=this.g,t=Tb[this.round-1];if(this.queue=[...t.of],this.next=0,e.hud.say(`Round ${this.round}`,t.say,3.6),e.sound.tick(!0),this.round===Eb){let t=e.fl,n=this.boss=new t8(this),r=Z(t.fwd.x,0,t.fwd.z).normalize();n.pos.copy(t.pos).addScaledVector(r,900).setY(Math.max(330,t.pos.y+60)),n.fwd.copy(r).negate(),e.sound.far(),e.shake=Math.max(e.shake,.5)}}ship(e){let t=this.w?.ship;if(!t?.visible)return;let n=this.g.fl;this.rise+=e;let r=Math.min(1,this.rise/2.4);if(r<1){t.position.y=-70*(1-r)**2;let e=Z(0,0,-1).applyAxisAngle(pb,t.rotation.y);if(t.position.distanceTo(n.pos)<1800)for(let n=0;n<2;n++)this.g.splash(t.position.clone().addScaledVector(e,mb()*300).add(Z(mb()*80,0,mb()*80)),5)}else this.solid||(this.solid=!0,t.position.y=0,t.updateMatrixWorld(!0),this.w.solid(this.w.hull,!0));!this.on&&Math.hypot(n.pos.x,n.pos.z)<this.w.spec.edge-500&&t.position.distanceTo(n.pos)>1300&&this.sinkShip()}deck(){let e=this.w?.ship;if(!e?.visible||!this.solid)return null;let t=t=>Z(-7,21,t).applyAxisAngle(pb,e.rotation.y).add(e.position);return[t(132),Z(0,0,-1).applyAxisAngle(pb,e.rotation.y),t(40)]}get aboard(){let e=this.w?.ship;return!!e?.visible&&this.g.fl.mode===`ground`&&e.position.distanceTo(this.g.fl.pos)<190}fly(e){let t=this.g,n=t.fl,r=1e9;this.rockets=this.rockets.filter(i=>{i.t+=e,i.speed+=(185-i.speed)*gb(1.1,e);let a=n.pos.clone().sub(i.p),o=a.length();if(a.divideScalar(Math.max(o,.1)),(n.mode!==`air`||t.state!==`fly`)&&(i.lost=!0),!i.lost){if(r=Math.min(r,o),n.spin>0&&o<260||i.t>.8&&i.v.dot(a)<.1)i.lost=!0,t.trick(`Missile dodged`,60);else{let t=i.v.angleTo(a);t>.001&&i.v.applyAxisAngle(xb.crossVectors(i.v,a).normalize(),Math.min(t,(i.t<.35?.4:1.15)*e)).normalize()}}let s=this.w.cast(i.p,i.v,i.speed*e+1);i.p.addScaledVector(i.v,i.speed*e),i.o.position.copy(i.p),i.o.quaternion.setFromUnitVectors(Sb.set(0,0,-1),i.v),(i.puff-=e)<=0&&(i.puff=.03,t.puffs.add(i.p,Z(mb()*3,mb()*3,mb()*3),.8,2.4,.9,`#f4efe8`,0,1,-1),t.puffs.add(i.p,i.v.clone().multiplyScalar(60),.8,.2,.12,Y[0],1,1));let c=!i.lost&&i.p.distanceTo(n.pos)<6.5;return c&&t.hit(.17,n.pos),c||s||i.p.y<1||i.t>(i.lost?5:8)?(i.o.removeFromParent(),t.puffs.burst(i.p,12,30,1.2,5,.8,[...Y,...vb],0,2,2),t.shock.add(i.p,n.fwd,20,Y[1]),t.sound.dent(),!1):!0}),this.beep-=e,r<900&&(t.hud.warn(.25),this.beep<=0&&(this.beep=hb(r/700,.09,.6),t.sound.tick(r<260)))}armour(e,t){return!!this.boss&&!this.boss.down&&this.boss.armour(e,t)}},$=(e,t=document)=>t.querySelector(e),r8=new U,i8=()=>matchMedia(`(pointer: coarse)`).matches,a8=(e,t,n)=>Math.max(t,Math.min(n,e)),o8=2380,s8=`<path d="M12 1l3 8 8 5v2l-8-2-1 5 3 2v1l-5-1-5 1v-1l3-2-1-5-8 2v-2l8-5z"/>`,c8=e=>`<i style="background:${y4[e][0]}"><svg viewBox="0 0 24 24">${y4[e][1]}</svg></i>`,l8=e=>{let t=b4.filter(t=>t.cat===e).length;return`${t} project${t>1?`s`:``}`},u8=class{g;mini;hitT=0;sayT=0;tick=0;helpT=20;trickT=0;last=``;hp=-1;warnT=0;marks=[];parked=!1;constructor(e){this.g=e;let t=document.documentElement.style;t.setProperty(`--bg`,u_.bg),t.setProperty(`--fg`,u_.fg),t.setProperty(`--hot`,u_.hot),t.setProperty(`--cool`,u_.cool);let n=this.keys().map(([e,t])=>`<li>${e.split(` `).map(e=>`<kbd>${e}</kbd>`).join(``)}<span>${t}</span></li>`).join(``);$(`#ui`).innerHTML=`
      <div class="load"><b>Tanmay Gautam</b><i><u></u></i></div>
      <div class="fly" hidden>
        <div class="foes"></div>
        <div class="where"><b></b><button data-do="home" hidden>Back to Main Map</button><span class="found"></span><span class="score" hidden></span></div>
        <div class="tools"><button data-do="fight" class="duel">Dogfight</button><button data-do="map">Map</button><button data-do="help">Controls</button><button data-do="reset">Reset plane</button><button data-do="sound">Sound on</button></div>
        <div class="way" hidden><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l8 19-8-5-8 5z" fill="currentColor"/></svg><span></span></div>
        <div class="aim"><svg viewBox="-30 -30 60 60" width="60" height="60"><circle r="17" fill="none" stroke-width="3"/><path d="M0-26v7M0 26v-7M-26 0h7M26 0h-7" stroke-width="3" fill="none"/></svg></div>
        <div class="dash"><div class="dial"><svg viewBox="0 0 120 120"><path class="t" d="M24 96A51 51 0 1 1 96 96"/><path class="v" d="M24 96A51 51 0 1 1 96 96" pathLength="100"/></svg><b>0</b><small>km/h</small></div>
          <div class="gauges"><div class="health"><svg viewBox="0 0 48 40" width="58" height="48"><path data-p="0" d="M22 13L2 20v5l20-2z"/><path data-p="1" d="M26 13l20 7v5l-20-2z"/><path data-p="2" d="M15 33l9-4 9 4v4H15z"/><path data-p="3" d="M24 1c3 0 4 5 4 12l-2 19h-4L20 13c0-7 1-12 4-12z"/></svg><span><b>Plane 1</b><small></small></span></div><div class="tank"><span>Boost</span><i><u></u></i></div></div></div>
        <button class="mini" aria-label="Open map"><canvas width="336" height="336"></canvas></button>
        <div class="help"><ul class="keys">${n}</ul></div><div class="ask" hidden></div><div class="trick" hidden><b></b><span></span></div><div class="game" hidden><b></b><span></span></div>
        <div class="edge" hidden><span>Enemy carrier ahead</span><button data-do="fight">Start the dogfight</button></div><div class="warn" hidden>Missile</div><div class="say" hidden><b></b><span></span></div>
        <div class="bar" hidden><button class="arrow" data-step="-1" aria-label="Previous board"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8"/></svg></button><button class="arrow" data-step="1" aria-label="Next board"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg></button><div class="what"><b></b><span></span></div><ol></ol><a class="act" target="_blank" rel="noopener"></a><button class="off" data-do="view">See the boards</button><span class="tip"></span></div>
        <div class="touch" hidden><div class="stick"><i></i></div><div class="btns"><button data-do="fight" class="duel wide">Dogfight</button><button data-t="brake">Brake</button><button data-t="land">Land</button><button data-t="boost">Boost</button><button data-t="fire">Fire</button></div></div>
      </div>
      <section class="front" hidden><div class="menu"><h1>Tanmay <br>Gautam</h1><p class="sub">Fly through my work</p>
        <div class="go"><button data-do="play" class="big">Play</button><button data-do="playfight">Dogfight</button><a href="${_4}">Simple website</a></div>
        <ol class="how"><li><b>Fly</b><span>Every island is a kind of design work.</span></li><li><b>Land</b><span>Stop on an island to see the project.</span></li><li><b>Fight</b><span>Eight rounds of enemy planes, whenever you like.</span></li></ol>
        <ul class="keys2">${[[`W S`,`Up, down`],[`A D`,`Turn`],[`Space`,`Boost`],[`Shift`,`Brake`],[`Click`,`Shoot`]].map(([e,t])=>`<li>${e.split(` `).map(e=>`<kbd>${e}</kbd>`).join(``)}<span>${t}</span></li>`).join(``)}</ul>
        <p class="tip2"><svg viewBox="0 0 48 34" width="42" height="30"><rect class="ph" x="16" y="3" width="16" height="28" rx="3"/><path class="lp" d="M8 5h32v20H8zM3 29h42"/></svg><span>${i8()?`Turn your phone sideways. It plays best on a laptop.`:`Best on a laptop. On a phone, turn it sideways.`}</span></p></div></section>
      <section class="map" hidden role="dialog" aria-label="Map"><div class="sheet"><canvas></canvas><div class="spots"></div></div><aside><h2>Map</h2><p>${i8()?`Tap`:`Click`} any place to go straight there.</p><div class="list"></div></aside><button class="close">Close</button><button class="tohome" data-do="front">Home screen</button></section>`,this.mini=$(`.mini canvas`).getContext(`2d`),$(`#ui`).addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;t.blur();let n=t.dataset,r=this.g;if(n.go)return this.map(!1),r.jump(n.go);if(n.step)return r.step(+n.step);(n.do===`map`||t.classList.contains(`mini`))&&this.map(!0),t.classList.contains(`close`)&&this.map(!1),n.do===`reset`&&r.reset(),n.do===`home`&&r.travel(`main`),n.do===`land`&&r.land(),n.do===`fight`&&r.duel.toggle(),n.do===`play`&&r.start(),n.do===`playfight`&&r.start(!0),n.do===`front`&&(this.map(!1),r.home()),n.do===`view`&&r.here&&(r.show?r.hide():r.look0(r.here)),n.do===`sound`&&(r.sound.start(),t.textContent=r.sound.toggle()?`Sound on`:`Sound off`),n.do===`help`&&(this.helpT=this.helpT>0?0:1e6)})}keys(){return[[`W S`,`Nose up, nose down`],[`A D`,`Left and right`],[`E Q`,`Faster, slower`],[`Space`,`Boost and take off`],[`Shift`,`Air brake`],[`Click`,`Shoot`],[`Mouse`,`Look around`],[`D D`,`Roll right`],[`A A`,`Roll left`],[`F`,`Turn back`],[`L`,`Land`],[`G`,`Dogfight`],[`V`,`Boards`],[`N`,`Skip time`],[`R`,`Reset plane`],[`M`,`Map`]]}progress(e){$(`.load u`).style.width=e*100+`%`}ready(){$(`.load`).hidden=!0,$(`.fly`).hidden=!1,i8()&&this.touch();let e=e=>`<li><button data-go="${e.id}"><b>${e.title}</b><small>${e.sub}</small></button></li>`;$(`.list`).innerHTML=v4.map(t=>`<h3>${c8(t.id)}${t.title}</h3><ul>${b4.filter(e=>e.cat===t.id).map(e).join(``)}</ul>`).join(``)+`<h3>More places</h3><ul>${x4.filter(e=>e.id!==`back`).sort((e,t)=>+(t.id===`contact`)-(e.id===`contact`)).map(e).join(``)}</ul><h3>Things to find</h3><ul class="finds"></ul>`;let t=this.g.worlds.main,n=t.map,r=o8,i=n.width*o8/t.spec.edge,a=$(`.sheet canvas`);a.width=a.height=n.width,a.getContext(`2d`).drawImage(n,(n.width-i)/2,(n.width-i)/2,i,i,0,0,n.width,n.width),$(`.spots`).innerHTML=t.marks.map(e=>{let t=`left:${(e.pos.x/r*.5+.5)*100}%;top:${(e.pos.z/r*.5+.5)*100}%`;return y4[e.id]?`<div class="group" data-spot="${e.id}" style="${t};--c:${y4[e.id][0]}"><button class="head" data-go="${e.id}">${c8(e.id)}<b>${S4[e.id].title}</b></button>${b4.filter(t=>t.cat===e.id).map(e=>`<button data-go="${e.id}">${e.title}</button>`).join(``)}</div>`:`<div class="group small" data-spot="${e.id}" style="${t}"><button data-go="${e.id}">${S4[e.id].title}</button></div>`}).join(``)+`<div class="me"><svg viewBox="0 0 24 24" width="38" height="38">${s8}</svg></div>`,this.world()}front(e){document.body.classList.toggle(`home`,e),$(`.front`).hidden=!e,e||(this.helpT=20,i8()&&this.say(`Fly with the stick`,`Hold Brake near an island to land.`,5))}world(){let e=this.g.world,t=e.spec.key===`main`;e.map&&($(`.where b`).textContent=t?`Main Map`:S4[e.spec.key].title,$(`[data-do=home]`).hidden=t,this.seen(),this.bar(null))}foes(e,t){let n=this.g,r=n.state===`fly`&&!n.show?n.duel.blips():[],i=$(`.foes`),a=n.view.cam,o=a.getWorldDirection(new U);for(;this.marks.length<r.length;){let e=document.createElement(`i`);e.innerHTML=`<svg viewBox="-20 -20 40 40"><path class="in" d="M-16-8v-8h8M8-16h8v8M16 8v8h-8M-8 16h-8v-8"/><path class="out" d="M0-15L11 11 0 5-11 11z"/></svg>`,i.append(e),this.marks.push(e)}this.marks.forEach((i,s)=>{let c=r[s];if(!c){i.hidden||=!0;return}i.hidden&&=!1;let l=c.pos.distanceTo(n.fl.pos),u=r8.copy(c.pos).sub(a.position).dot(o)<0;r8.copy(c.pos).project(a);let d=r8.x,f=r8.y;u&&(d=-d,f=-f);let p=u||Math.abs(d)>.97||Math.abs(f)>.95,m=`${c.kind}${p?` off`:``}`;i.className!==m&&(i.className=m);let h=1,g=0;if(p){let n=Math.max(Math.abs(d)/.86,Math.abs(f)/.78,.001);d/=n,f/=n,g=Math.atan2(d*e,f*t),h=Math.max(.75,1.25-l/1400)}else h=Math.max(.5,Math.min(2.4,105/Math.max(30,l)*(c.kind===`missile`?.6:1)*1.9));i.style.transform=`translate(${((d*.5+.5)*e).toFixed(1)}px,${((-f*.5+.5)*t).toFixed(1)}px) translate(-50%,-50%) rotate(${g.toFixed(3)}rad) scale(${h.toFixed(2)})`})}touch(){let e=$(`.touch`),t=$(`.stick`),n=$(`.stick i`),r=this.g.touch={x:0,y:0,fire:!1,boost:!1,brake:!1};e.hidden=!1,document.body.classList.add(`phone`);let i=-1,a=e=>{if(e.pointerId!==i)return;let a=t.getBoundingClientRect(),o=a.width*.42,s=(e.clientX-a.left-a.width/2)/o,c=(e.clientY-a.top-a.height/2)/o,l=Math.hypot(s,c);l>1&&(s/=l,c/=l),r.x=s*Math.abs(s)**.3,r.y=-c*Math.abs(c)**.3,n.style.transform=`translate(${s*o}px,${c*o}px)`};t.addEventListener(`pointerdown`,e=>{i=e.pointerId,t.setPointerCapture(i),a(e)}),t.addEventListener(`pointermove`,a);let o=e=>{e.pointerId===i&&(i=-1,r.x=r.y=0,n.style.transform=``)};t.addEventListener(`pointerup`,o),t.addEventListener(`pointercancel`,o),e.querySelectorAll(`[data-t]`).forEach(e=>{let t=e.dataset.t,n=t!==`land`;e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.classList.add(`on`),t===`land`?this.g.land():r[t]=!0});for(let i of[`pointerup`,`pointercancel`])e.addEventListener(i,()=>{e.classList.remove(`on`),n&&(r[t]=!1)})})}finds(){let e=this.g,t=e.world.friends(e.met),n=[`Leviathan`,`Giant squid`,`Big mouth`].filter(t=>e.met.has(t)).length,r=e.best,i=[[`Yellow ducks`,e.ducks.size===8?`Gold plane unlocked`:`${e.ducks.size} of 8, find all for a gold plane`,e.ducks.size===8],[`Sea creatures`,`${t} of 4, fly close to say hello`,t===4],[`Ring Race`,r.race===void 0?`No time yet`:`Best ${r.race.toFixed(1)} s`,r.race!==void 0],[`Balloon Park`,r.pop===void 0?`No score yet`:`Best ${r.pop} popped`,r.pop!==void 0],[`Volcano`,e.met.has(`Volcano`)?`Done`:`Fly over the crater`,e.met.has(`Volcano`)],[`The deep`,`${n} of 3, fly low over the open sea`,n===3],[`Dogfight`,e.found.has(`boss`)?`You beat the fortress`:r.fight?`Round ${r.fight} of 8 won`:`Press G, or fly past the edge of the map`,e.found.has(`boss`)]];$(`.finds`).innerHTML=i.map(([e,t,n])=>`<li class="${n?`ok`:``}"><b>${e}</b><small>${t}</small></li>`).join(``)}seen(){let e=b4.filter(e=>this.g.found.has(e.id)),t=e.length;$(`.found`).textContent=`${t} of ${b4.length} projects seen`;for(let t of e)document.querySelectorAll(`.spots [data-go="${t.id}"],.list [data-go="${t.id}"]`).forEach(e=>e.classList.add(`seen`))}map(e){let t=this.g;if(t.state===`load`||t.state===`warp`||t.state===`home`||(t.mapOpen=e,$(`.map`).hidden=!e,!e))return;this.seen(),this.finds();let n=t.world,r=n.spec.key===`main`,i=r?t.fl.pos:t.worlds.main.marks.find(e=>e.id===n.spec.key).pos,a=$(`.me`),o=o8;a.style.left=a8(i.x/o*50+50,1,99)+`%`,a.style.top=a8(i.z/o*50+50,1,99)+`%`,a.style.transform=`translate(-50%,${r?-50:-150}%) rotate(${r?-t.fl.yaw:0}rad)`,document.querySelectorAll(`.group`).forEach(e=>e.classList.toggle(`here`,!r&&e.dataset.spot===n.spec.key)),this.spread()}spread(){let e=$(`.sheet`).getBoundingClientRect(),t=[...document.querySelectorAll(`.group,.me`)].map(e=>{e.style.margin=`0`;let t=e.getBoundingClientRect();return{e,pin:e.classList.contains(`me`),x:t.left+t.width/2,y:t.top+t.height/2,w:t.width+8,h:t.height+8,x0:t.left+t.width/2,y0:t.top+t.height/2}});for(let n=0;n<90;n++){let n=!1;for(let e of t)for(let r of t){if(e===r)continue;let t=r.x-e.x,i=r.y-e.y,a=(e.w+r.w)/2-Math.abs(t),o=(e.h+r.h)/2-Math.abs(i);if(!(a<=0||o<=0)){if(n=!0,a<o){let n=(t<0?-1:1)*a*.26;e.pin||(e.x-=n),r.pin||(r.x+=n)}else{let t=(i<0?-1:1)*o*.26;e.pin||(e.y-=t),r.pin||(r.y+=t)}}}for(let n of t)n.x=a8(n.x,e.left+n.w/2+8,e.right-n.w/2-8),n.y=a8(n.y,e.top+n.h/2+8,e.bottom-n.h/2-8);if(!n)break}for(let e of t)e.pin||(e.e.style.margin=`${e.y-e.y0}px 0 0 ${e.x-e.x0}px`)}hit(){this.hitT=.14}warn(e){this.warnT=Math.max(this.warnT,e)}trick(e,t,n){let r=$(`.trick`);r.hidden=!1,$(`b`,r).textContent=e,$(`span`,r).textContent=`+${t*n}`+(n>1?`, ${n} in a row`:``),r.classList.remove(`bump`),r.offsetWidth,r.classList.add(`bump`),this.trickT=1.5;let i=$(`.score`);i.hidden=!1,i.textContent=`${this.g.score.toLocaleString(`en-IN`)} points`}say(e,t,n=4){let r=$(`.say`);r.hidden=!1,$(`b`,r).textContent=e;let i=$(`span`,r);i.textContent=t,i.hidden=!t,this.sayT=n}prompt(e){if(e===this.last)return;this.last=e;let t=$(`.ask`);t.hidden=!e,t.innerHTML=e}edge(e){let t=$(`.edge`),n=e>0&&this.sayT<=0;if(t.hidden===n&&(t.hidden=!n),n){let n=e===2,r=$(`button`,t);$(`span`,t).textContent=n?`End of the sea`:`Enemy carrier ahead`,r.hidden!==n&&(r.hidden=n)}}bar(e){let t=$(`.bar`),n=e?.isle.kind;if(this.seen(),!e||n===`back`||n===`home`||e.id===`fire`||e.id===`duck`){t.hidden=!0,this.parked=!1,document.body.classList.remove(`viewing`,`parked`);return}let r=S4[e.id],i=e.boards.length,a=$(`.act`,t),o=this.g.link(e.id,n),s=n===`project`?`Open project`:n===`contact`?`Send a mail`:n===`fun`?`Start`:``;t.hidden=!1,t.classList.remove(`in`),t.offsetWidth,t.classList.add(`in`);let c=!!this.g.show;this.parked=!0,document.body.classList.toggle(`viewing`,c),document.body.classList.toggle(`parked`,!c),$(`.off`,t).hidden=c||!i,$(`.tip`,t).innerHTML=this.g.touch?c?``:`Boost takes off`:c?`<kbd>W</kbd> drive`:`<kbd>W</kbd> drive <kbd>Space</kbd> take off`,this.helpT=Math.min(this.helpT,0),$(`.say`).hidden=!0,t.querySelectorAll(`.arrow,ol`).forEach(e=>e.hidden=!c),$(`.what b`,t).textContent=r.title,$(`.what span`,t).textContent=n===`cat`?`${l8(e.id)}. Fly through the ring above to see ${b4.filter(t=>t.cat===e.id).length>1?`them`:`it`}.`:r.sub,$(`ol`,t).innerHTML=`<li></li>`.repeat(i+1),a.hidden=!s,a.textContent=s,o?a.href=o:a.removeAttribute(`href`),a.onclick=o?null:e=>{e.preventDefault(),this.g.act()},this.board()}board(){let e=this.g.show;$(`.bar ol`).querySelectorAll(`li`).forEach((t,n)=>t.classList.toggle(`on`,n===(e?.k??0)))}put(e,t,n){e.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px) translate(-50%,-50%)`}lostT=0;lost(e){let t=this.g,n=t.fl;if(t.state!==`fly`||n.mode!==`air`||t.game||t.duel.on||t.world.marks.some(e=>e.o<.3||e.isle.kind!==`cat`&&e.isle.kind!==`project`?!1:(r8.copy(e.title.position).project(t.view.cam),r8.z<1&&Math.abs(r8.x)<.95&&Math.abs(r8.y)<.95)))return this.lostT=0,null;if((this.lostT+=e)<1)return null;let r=e=>e.reduce((e,t)=>!e||t.pos.distanceTo(n.pos)<e.pos.distanceTo(n.pos)?t:e,null),i=t.world.marks.filter(e=>e.isle.kind===`cat`||e.isle.kind===`project`);return r(i.filter(e=>e.isle.kind===`project`?!t.found.has(e.id):b4.some(n=>n.cat===e.id&&!t.found.has(n.id))))??t.world.marks.find(e=>e.isle.kind===`back`)??r(i)}frame(e){let t=this.g,n=t.fl,r=t.view.cam,i=innerWidth,a=innerHeight,o=t.world;this.sayT-=e,this.sayT<=0&&!$(`.say`).hidden&&($(`.say`).hidden=!0),(this.trickT-=e)<=0&&!$(`.trick`).hidden&&($(`.trick`).hidden=!0),this.helpT-=e,$(`.help`).classList.toggle(`off`,this.helpT<=0),this.hitT-=e,this.warnT-=e;let s=$(`.warn`),c=this.warnT<=0;s.hidden!==c&&(s.hidden=c),this.foes(i,a);let l=t.state===`fly`&&n.mode===`air`,u=$(`.aim`);if(u.hidden=!l,l){r8.copy(n.pos).addScaledVector(t.aim,420);let e=r8.clone().sub(r.position).dot(r.getWorldDirection(new U))<0;r8.project(r),u.hidden=e,this.put(u,(r8.x*.5+.5)*i,(-r8.y*.5+.5)*a),u.classList.toggle(`hit`,this.hitT>0),u.classList.toggle(`lock`,!!t.aimTo),u.classList.toggle(`calm`,!t.aimTo&&!t.firing&&!t.touch?.fire)}let d=t.target??this.lost(e),f=t.game,p=$(`.way`),m=f?.kind===`race`?i3[f.i]:null;if((d||m)&&t.state===`fly`&&!t.show){let e=m?o.rings.find(e=>e.race===f.i).pos:d.pos,s=e.distanceTo(n.pos);r8.copy(e),m||r8.setY(d.top);let c=r8.clone().sub(r.position).dot(r.getWorldDirection(new U))<0;r8.project(r);let l=r8.x,u=r8.y;c&&(l=-l,u=-u);let h=s>160&&n.mode!==`auto`&&(c||Math.abs(l)>.95||Math.abs(u)>.9),g=m?`Ring ${f.i+1}`:S4[d.id].title,_=s>1e3?(s/1e3).toFixed(1)+` km`:Math.round(s/10)*10+` m`;if(p.hidden=!h,h){let e=Math.max(Math.abs(l)/Math.max(.4,1-250/i),Math.abs(u)/.66,.001);t.touch&&a>i?this.put(p,i/2,178):this.put(p,(l/e*.5+.5)*i,(-u/e*.5+.5)*a),$(`svg`,p).style.transform=`rotate(${Math.atan2(l*i,u*a)}rad)`,$(`span`,p).textContent=`${g}, ${_}`}}else p.hidden||=!0;if(++this.tick%3)return;let h=Math.abs(n.speed),g=Math.round(h*3.1/5)*5;$(`.dial b`).textContent=String(g),$(`.dial .v`).style.strokeDasharray=`${Math.min(100,h/180*100)} 200`,$(`.dash`).classList.toggle(`fast`,n.boosting),$(`.dash`).classList.toggle(`dry`,n.empty),$(`.tank u`).style.transform=`scaleX(${Math.max(0,n.fuel).toFixed(3)})`;let _=n.hp<=0?4:n.hp<.25?3:n.hp<.5?2:+(n.hp<.85);_!==this.hp&&(this.hp=_,$(`.health`).dataset.hp=String(_),$(`.health small`).textContent=[`Like new`,`Scratched`,`Smoking`,`Falling apart`,`Broken`][_]),$(`.health b`).textContent=`Plane ${t.planeNo}`,this.tick%9==0&&$(`[data-t=land]`).classList.toggle(`gone`,n.mode!==`air`);let v=$(`.game`),y=t.duel;v.hidden=!f&&!y.on,document.body.classList.toggle(`duel`,y.on);let b=y.on?`Leave dogfight`:`Dogfight`;if(document.querySelectorAll(`.duel[data-do]`).forEach(e=>{e.textContent!==b&&(e.textContent=b)}),y.on){let[e,t]=y.line;$(`b`,v).textContent=e,$(`span`,v).textContent=t}else f&&($(`b`,v).textContent=f.kind===`race`?f.t.toFixed(1):String(Math.max(0,Math.ceil(40-f.t))),$(`span`,v).textContent=f.kind===`race`?`${f.i} of ${i3.length} rings`:`${f.n} popped`);let x=o.map,S=o.spec.edge,C=this.mini,w=x.width/(S*2),T=(n.pos.x+S)*w,E=(n.pos.z+S)*w,D=700*w;C.save(),C.clearRect(0,0,336,336),C.beginPath(),C.arc(168,168,162,0,7),C.clip(),C.fillStyle=b_.sea[2],C.fillRect(0,0,336,336),C.translate(168,168),C.rotate(n.yaw),C.scale(168/D,168/D),C.drawImage(x,-T,-E),C.restore(),C.save(),C.translate(168,168);let O=Math.cos(n.yaw),ee=Math.sin(n.yaw),k=e=>{let t=(e.x-n.pos.x)/700*336/2,r=(e.z-n.pos.z)/700*336/2;return[t*O-r*ee,t*ee+r*O]};for(let e of o.monsters.list){let[t,n]=k(e.pos);Math.hypot(t,n)>148||(C.beginPath(),C.arc(t,n,6,0,7),C.fillStyle=`#ffffff`,C.strokeStyle=u_.cool,C.lineWidth=5,C.stroke(),C.fill())}for(let e of t.duel.list){if(e.hidden||e.mode===`fall`)continue;let[t,n]=k(e.pos),r=Math.max(1,Math.hypot(t,n)/146);C.beginPath(),C.arc(t/r,n/r,9,0,7),C.fillStyle=`#e0231a`,C.strokeStyle=`#ffffff`,C.lineWidth=5,C.stroke(),C.fill()}for(let e of o.marks){let[t,n]=k(e.pos),r=Math.hypot(t,n),i=e===d;if(r>144){if(!i)continue;t*=144/r,n*=144/r}let a=!!y4[e.id]||e.isle.kind===`project`;C.beginPath(),C.arc(t,n,i?16:a?14:8,0,7),C.fillStyle=y4[e.id]?.[0]??(e.isle.kind===`project`?u_.hot:`#ffffff`),C.strokeStyle=`#ffffff`,a||(C.strokeStyle=l_),C.lineWidth=6,C.stroke(),C.fill()}C.fillStyle=u_.hot,C.strokeStyle=`#ffffff`,C.lineWidth=6,C.lineJoin=`round`,C.beginPath(),C.moveTo(0,-19),C.lineTo(14,16),C.lineTo(0,8),C.lineTo(-14,16),C.closePath(),C.stroke(),C.fill(),C.restore(),C.beginPath(),C.arc(168,168,162,0,7),C.lineWidth=10,C.strokeStyle=u_.bg,C.stroke()}},d8=new ds(new yc(2,2)),f8=new mu(-1,1,1,-1,0,1),p8=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,m8=class{el;r;scene=new ui;cam=new pu(62,1,.6,9e3);rt;b1;b2;sm;sun=new mu(-1,1,1,-1,1,1400);blur;bright;last;aa;out=null;scale=1;speed=0;lines=0;hurt=0;flash=0;range=190;w=1;h=1;mobile=matchMedia(`(pointer: coarse)`).matches;constructor(e){this.el=e,this.r=new c_({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.r.outputColorSpace=F,this.r.autoClear=!1,this.r.info.autoReset=!1;let t=this.mobile?1024:2048;this.sm=new wn(t,t,{depthTexture:new ic(t,t,m),minFilter:yl,magFilter:yl});let n=this.sm.depthTexture;n.compareFunction=515,n.minFilter=n.magFilter=o,X.uShadow.value=n,this.sun.layers.set(1),this.make(),this.size(),addEventListener(`resize`,()=>this.size())}make(){let e=e=>({tex:{value:null},d:{value:new V},...e});this.bright=new nl({uniforms:e({}),vertexShader:p8,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tex; uniform vec2 d; varying vec2 vUv; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) c += texture2D(tex, vUv + (vec2(float(i & 1), float(i >> 1)) - .5) * d * 2.).rgb; c *= .25; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.98, 1.25, l), 1.); }`}),this.blur=new nl({uniforms:e({}),vertexShader:p8,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tex; uniform vec2 d; varying vec2 vUv; void main(){ vec3 c = texture2D(tex, vUv).rgb * .2; for (int i = 1; i < 5; i++) { float f = float(i), w = .2 * exp(-f * f * .14); c += (texture2D(tex, vUv + d * f * 1.5).rgb + texture2D(tex, vUv - d * f * 1.5).rgb) * w; } gl_FragColor = vec4(c * .78, 1.); }`}),this.aa=new nl({uniforms:e({}),vertexShader:p8,depthTest:!1,depthWrite:!1,fragmentShader:`uniform sampler2D tex; uniform vec2 d; varying vec2 vUv; float L(vec3 c) { return dot(c, vec3(.299, .587, .114)); } void main(){ vec3 m = texture2D(tex, vUv).rgb; float M = L(m), a = L(texture2D(tex, vUv + vec2(-1., 1.) * d).rgb), b = L(texture2D(tex, vUv + d).rgb), c = L(texture2D(tex, vUv - d).rgb), e = L(texture2D(tex, vUv + vec2(1., -1.) * d).rgb), lo = min(M, min(min(a, b), min(c, e))), hi = max(M, max(max(a, b), max(c, e))); if (hi - lo < max(.05, hi * .10)) { gl_FragColor = vec4(m, 1.); return; } vec2 g = vec2(-((a + b) - (c + e)), (a + c) - (b + e)); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + c + e) * .03, .008)), -8., 8.) * d; vec3 A = .5 * (texture2D(tex, vUv - g / 6.).rgb + texture2D(tex, vUv + g / 6.).rgb), B = A * .5 + .25 * (texture2D(tex, vUv - g * .5).rgb + texture2D(tex, vUv + g * .5).rgb); float l = L(B); gl_FragColor = vec4(l < lo || l > hi ? A : B, 1.); }`}),this.last=new nl({uniforms:{...X,tex:{value:null},depth:{value:null},glow:{value:null},uSpeed:{value:0},uLines:{value:0},uHurt:{value:0},uFlash:{value:0},near:{value:.6},far:{value:9e3},uSunP:{value:new U}},defines:this.mobile?{LITE:1}:{},vertexShader:p8,depthTest:!1,depthWrite:!1,fragmentShader:n1+`
        uniform sampler2D tex, depth, glow; uniform float uSpeed, uLines, uHurt, uFlash, near, far; uniform vec3 uSunP; varying vec2 vUv;
        float lin(vec2 u) { float z = textureLod(depth, u, 0.).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
        vec4 at4(vec2 u) { return textureLod(tex, u, 0.); }
        vec3 at(vec2 u) { return textureLod(tex, u, 0.).rgb; }
        float hash(vec2 p) { return fract(sin(dot(p, vec2(41.31, 289.17))) * 43758.5453); }
        void main() {
          vec2 px = 1. / uRes, u = vUv, q = u - .5; float asp = uRes.x / uRes.y, r = length(q * vec2(asp, 1.)), d0 = lin(u); vec4 c4 = at4(u); vec3 c = c4.rgb;
        #ifndef LITE
          // brush marks: the smoothest of four little neighbourhoods wins. Things close to you stay sharp
          float far01 = smoothstep(24., 60., d0) * smoothstep(.04, .08, c4.a); if (far01 > 0.) { vec3 best = vec3(0.); float lowv = 1e9; vec4 nz = textureLod(uNoise, u * vec2(asp, 1.) * 3.1, 0.); float ang = (nz.r - .5) * 5.; mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)); float k = uRes.y / 1000. * (.9 + .5 * smoothstep(120., 900., d0));
          for (int s = 0; s < 4; s++) { vec2 dir = vec2(float(s & 1) * 2. - 1., float(s >> 1) * 2. - 1.); vec3 m = vec3(0.), v = vec3(0.); for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) { vec3 t = at(u + rot * (vec2(float(i), float(j)) * dir * vec2(1.35, .8)) * px * k); m += t; v += t * t; } m /= 9.; v = abs(v / 9. - m * m); float g = v.r + v.g + v.b; if (g < lowv) { lowv = g; best = m; } }
          c = mix(c, best, .80 * far01); }
        #endif
          // the edges of the picture smear when you go fast
          float sp = uSpeed * smoothstep(.24, .95, r); if (sp > .01) { vec3 s = c; for (int i = 1; i < 6; i++) s += at(u - q * sp * .018 * float(i)); c = mix(c, s / 6., min(1., sp * 1.6)); }
          // thin ink line where one thing stands in front of another, gone in the distance
          vec2 o = px * max(1., uRes.y / 1000.); float dl = lin(u - vec2(o.x, 0.)), dr = lin(u + vec2(o.x, 0.)), dt = lin(u + vec2(0., o.y)), db = lin(u - vec2(0., o.y));
          float e = max(abs(dl + dr - 2. * d0), abs(dt + db - 2. * d0)) / d0, mn = min(min(dl, dr), min(min(dt, db), d0));
          float al = min(c4.a, min(min(at4(u - vec2(o.x, 0.)).a, at4(u + vec2(o.x, 0.)).a), min(at4(u + vec2(0., o.y)).a, at4(u - vec2(0., o.y)).a)));
          float line = smoothstep(.014, .040, e) * smoothstep(900., 180., mn) * smoothstep(.2, 1., al); c = mix(c, uInk, line * .78);
          c += textureLod(glow, u, 0.).rgb * mix(.34, .95, uNight);
          if (uSunP.z > 0.) { float sd = length((uSunP.xy - u) * vec2(asp, 1.)); c += uGlow * exp(-sd * 2.6) * .15 * uSunP.z; }
          c = clamp(c, 0., 1.); c = mix(c, c * c * (3. - 2. * c), .17); c *= 1. - smoothstep(.62, 1.3, r) * .22;
          // drawn speed lines shooting in from the edges
          if (uLines > .01) { float an = atan(q.y, q.x * asp) / 6.28318 + .5, tick = floor(uTime * 16.), l = 0.; for (int k = 0; k < 2; k++) { float N = k == 0 ? 84. : 150., id = floor(an * N), h = hash(vec2(id, tick + float(k) * 7.)), h2 = hash(vec2(id + 31., tick)); float len = mix(1.05, .40 + .22 * h2, uLines), w = abs(fract(an * N) - .5) * 2.; l = max(l, step(.80 - .22 * uLines, h) * smoothstep(1., .55, w / max(.05, (r - len) * 2.6)) * smoothstep(len, len + .10, r)); } c = mix(c, vec3(1., .99, .95), l * .60 * uLines); }
          c = mix(c, vec3(.86, .10, .08), uHurt * smoothstep(.25, 1., r) * .75); c = mix(c, vec3(1., .985, .95), uFlash); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
          gl_FragColor = vec4(c, 1.);
        }`})}size(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,(this.mobile,1.5))*this.scale;this.r.setPixelRatio(1),this.w=Math.max(2,Math.round(e*n)),this.h=Math.max(2,Math.round(t*n)),this.r.setSize(this.w,this.h,!1),this.out?.dispose(),this.out=this.mobile||n>1.4?null:new wn(this.w,this.h,{depthBuffer:!1}),this.rt?.dispose(),this.b1?.dispose(),this.b2?.dispose(),this.rt=new wn(this.w,this.h,{type:g,samples:this.mobile?2:4,depthTexture:new ic(this.w,this.h,m)});let r=Math.max(2,this.w>>2),i=Math.max(2,this.h>>2);this.b1=new wn(r,i,{type:g,depthBuffer:!1}),this.b2=this.b1.clone(),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),X.uRes.value.set(this.w,this.h)}pass(e,t){d8.material=e,this.r.setRenderTarget(t),this.r.render(d8,f8)}shadows(e){let t=this.sun,n=this.sm.width,r=this.range,i=X.uSun.value;t.left=t.bottom=-r,t.right=t.top=r,t.position.copy(e).addScaledVector(i,700),t.up.set(0,1,0),t.lookAt(e),t.updateMatrixWorld();let a=2*r/n,o=t.position.clone().applyQuaternion(t.quaternion.clone().invert());o.x=Math.round(o.x/a)*a,o.y=Math.round(o.y/a)*a,t.position.copy(o.applyQuaternion(t.quaternion)),t.updateProjectionMatrix(),t.updateMatrixWorld(),X.uShadowM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),this.scene.overrideMaterial=s1,this.r.setRenderTarget(this.sm),this.r.clear(!0,!0,!1),this.r.render(this.scene,t),this.scene.overrideMaterial=null}draw(e,t=!0){this.r.info.reset(),X.uCam.value.copy(this.cam.position),this.cam.updateMatrixWorld(),X.uShadowOn.value=+!!t,t&&this.shadows(e),this.r.setRenderTarget(this.rt),this.r.clear(!0,!0,!1),this.r.render(this.scene,this.cam),this.bright.uniforms.tex.value=this.rt.texture,this.bright.uniforms.d.value.set(1/this.w,1/this.h),this.pass(this.bright,this.b1);for(let[e,t,n,r]of[[this.b1,this.b2,1,0],[this.b2,this.b1,0,1],[this.b1,this.b2,2.4,0],[this.b2,this.b1,0,2.4]])this.blur.uniforms.tex.value=e.texture,this.blur.uniforms.d.value.set(n/this.b1.width,r/this.b1.height),this.pass(this.blur,t);let n=this.last.uniforms;n.tex.value=this.rt.texture,n.depth.value=this.rt.depthTexture,n.glow.value=this.b1.texture,n.uSpeed.value=this.speed,n.uLines.value=this.lines,n.uHurt.value=this.hurt,n.uFlash.value=this.flash;let r=X.uSun.value.clone().multiplyScalar(4e3).add(this.cam.position).project(this.cam),i=this.cam.getWorldDirection(new U).dot(X.uSun.value);n.uSunP.value.set(r.x*.5+.5,r.y*.5+.5,i>0?Math.min(1,i*1.6):0),this.pass(this.last,this.out),this.out&&(this.aa.uniforms.tex.value=this.out.texture,this.aa.uniforms.d.value.set(1/this.w,1/this.h),this.pass(this.aa,null))}},h8=()=>{let e=NaN;return t=>{let n=Math.floor(t),r=n>e;return e=n,r}},g8=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),_8=e=>{let t=g8(e);return t*t*(3-2*t)},v8=(e,t,n=0,r=0)=>{let i=Q.alive[e],a=new ds(i.geo,y1());return a.layers.enable(1),t===void 0?a.position.copy(i.pivot):a.position.set(t,n,r),a};function y8(e,t,n,r=0){let i=e/2-n,a=t/2-n,o=Math.PI/2*n,s=[2*a,o,2*i,o,2*a,o,2*i,o],c=s.reduce((e,t)=>e+t);return{L:c,at(e,t,o){e=(e%c+c)%c;let l=0;for(;e>s[l];)e-=s[l++];let u=l>>1,d=[[i,-a],[-i,-a],[-i,a],[i,a]][u],f=u*Math.PI/2;if(l%2){let i=f+e/n;t.position.set(d[0]+Math.cos(i)*n,o,r+d[1]-Math.sin(i)*n),t.rotation.y=i}else{let s=[[i+n,a-e],[i-e,-a-n],[-i-n,-a+e],[-i+e,a+n]][u];t.position.set(s[0],o,r+s[1]),t.rotation.y=f}}}}var b8=(e,t)=>{let n=new vc(e.map(([e,t])=>Z(e,0,t)),t,`catmullrom`,.5),r=Z(),i=Z();return{L:n.getLength(),at(e,a,o,s=0,c=1){e=t?(e%1+1)%1:g8(e),n.getPointAt(e,r),n.getTangentAt(e,i).multiplyScalar(c),a.position.set(r.x-i.z*s,o,r.z+i.x*s),a.rotation.y=Math.atan2(-i.x,-i.z)}}},x8={uiux(e){let t=[0,1,2,3].map(()=>e(v8(`heart`,0))),n=e(v8(`cursor`,0)),r=e(v8(`knob`)),i=e(v8(`slide`)),a=[[-132,32,-66],[-86,30,-24],[88,32,-70],[132,30,-20],[112,26,52],[-108,28,52]];return e=>{t.forEach((t,n)=>{let r=(e*.16+n/4)%1;t.position.set(-132+Math.sin(e*1.1+n*2)*7,16+r*74,-66+Math.cos(e*.8+n)*4),t.scale.setScalar(Math.max(.001,.72*_8(r*6)*_8((1-r)*4))),t.rotation.set(0,Math.sin(e+n)*.5,0)});let o=e/1.9,s=Math.floor(o),c=o-s,l=a[s%a.length],u=a[(s+1)%a.length],d=_8(c/.55),f=Math.max(0,Math.sin(g8((c-.62)/.24)*Math.PI));n.position.set(l[0]+(u[0]-l[0])*d,l[1]+(u[1]-l[1])*d+Math.sin(d*Math.PI)*14-f*9,l[2]+(u[2]-l[2])*d),n.rotation.set(-.25-f*.3,0,0),n.scale.setScalar(1-f*.1),r.position.x=-112+16*(_8(Math.sin(e*.9)*2.4+.5)*2-1),i.position.x=110+Math.sin(e*.7)*25}},uxr(e){let t=e(v8(`lens`,0)),n=[0,1,2,3,4].map(t=>e(v8(`bar`+t))),r=[[112,92],[118,58],[122,-2],[96,84]];return e=>{let i=e/2.4,a=Math.floor(i),o=_8((i-a)/.5),s=r[a%4],c=r[(a+1)%4];t.position.set(s[0]+(c[0]-s[0])*o,8+Math.sin(o*Math.PI)*9,s[1]+(c[1]-s[1])*o),t.rotation.x=Math.sin(o*Math.PI)*.22,n.forEach((t,n)=>{t.scale.y=.78+.42*Math.sin(e*1.3+n*1.25)})}},toy(e,t){let n=h8(),r=y8(349,289,38.5),i=[`loco`,`wagonA`,`wagonB`,`wagonA`].map(t=>e(v8(t,0)));return e=>{n(e/13)&&t(`toot`),i.forEach((t,n)=>{r.at(e*30-n*31,t,-4.5),t.position.y+=Math.abs(Math.sin(e*9+n))*.35})}},pack(e,t){let n=[h8(),h8(),h8()],r=[[-62,-36],[74,-26],[-92,96]],i=r.map(()=>e(v8(`drop`,0)));return e=>i.forEach((i,a)=>{let o=(e*.085+a/3)%1,s=g8(o/.72),c=g8((o-.72)/.03);n[a](e*.085+a/3+.28)&&t(`thud`),i.position.set(r[a][0]+Math.sin(e*.9+a)*9*(1-s),170*(1-s),r[a][1]+Math.cos(e*.7+a)*7*(1-s)),i.rotation.set(Math.sin(e*1.2+a)*.1*(1-s),a+e*.1*(1-s),Math.cos(e*1.1+a)*.1*(1-s));let l=_8(o*12)*_8((1-o)*14);i.scale.set(Math.max(.001,l),Math.max(.001,l*(1-Math.sin(c*Math.PI)*.12)),Math.max(.001,l))})},prod(e){let t=(t,n,r,i)=>{let a=new ni,o=v8(t,0);return a.position.set(n,r,i),a.rotation.set(Math.PI/2,.35,0,`YXZ`),a.add(o),e(a),o},n=t(`gearA`,-98,36,-74),r=t(`gearB`,-52,25,-92),i=e(v8(`gearC`,-116,4,52)),a=e(v8(`gearD`,-84.5,4,78));return e=>{n.rotation.y=e*.5,r.rotation.y=.2-e*.5*14/9,i.rotation.y=-e*.7,a.rotation.y=.2+e*.7*11/7}},form(e){let t=e(v8(`twist`));return e=>{t.rotation.y=e*.9;let n=1+Math.sin(e*.8)*.05;t.scale.set(1/n,n,1/n)}},comm(e){let t=e(v8(`say`)),n=e(v8(`bang`));return e=>{let r=Math.max(0,Math.sin(e*2.1))**3;t.rotation.z=Math.sin(e*1.6)*.05,t.scale.setScalar(1+r*.06);let i=Math.max(0,Math.sin(e*2.1+2.2))**6;n.scale.setScalar(1+i*.16),n.rotation.z=Math.sin(e*13)*.03*i}},mail(e){let t=[0,1,2,3].map(()=>e(v8(`dart`,0)));return e=>t.forEach((t,n)=>{let r=e*(.42+n*.03)+n*1.7,i=128+n*15;t.position.set(Math.cos(r)*i,44+n*13+Math.sin(e*.9+n*2)*11,-Math.sin(r)*i*.85),t.rotation.set(Math.cos(e*.9+n*2)*.16,r,.38,`YXZ`)})},"p-pulse"(e){let t=[[-120,14],[-74,14],[-64,28],[-52,2],[-38,66],[-24,6],[-14,14],[14,14],[26,30],[38,2],[52,58],[66,8],[76,14],[120,14]],n=e(v8(`beat`,0)),r=[[`runA`,269,241,92.5,21,0],[`runB`,251,223,83.5,25,120],[`runC`,269,241,92.5,21,330]].map(([t,n,r,i,a,o])=>({o:e(v8(t,0)),p:y8(n,r,i,-18),v:a,at:o}));return e=>{let i=-120+e*74%260,a=Math.max(1,t.findIndex(e=>e[0]>=i)),o=t[a-1],s=t[a];i<120&&n.position.set(i,o[1]+(s[1]-o[1])*(i-o[0])/(s[0]-o[0])+6,-(46+Math.sqrt(103**2-Math.max(0,Math.abs(i)-42)**2))+2),n.scale.setScalar(i<120?1:.001),r.forEach((t,n)=>{t.p.at(e*t.v+t.at,t.o,Math.abs(Math.sin(e*7+n*2))*3.2),t.o.rotation.x=-.14,t.o.rotation.order=`YXZ`,t.o.rotation.z=Math.sin(e*7+n*2)*.09})}},"p-tether"(e,t){let n=h8(),r=b8([[85,60],[88,30],[98,-10],[100,-60],[72,-100],[30,-84],[-30,-84],[-68,-100],[-94,-60],[-98,-10],[-88,40],[-85,70],[-70,80],[0,92],[70,82]],!0),i=e(v8(`carA`,0)),a=e(v8(`carB`,0)),o=e(v8(`carA`,0)),s=e(v8(`pinA`,-112,0,66));return i.scale.setScalar(.82),a.scale.setScalar(.82),o.scale.setScalar(.82),e=>{n(e/17+.5)&&t(`horn`);let c=e*20/r.L;r.at(c,i,.5,2.8),r.at(-c*1.15+.3,a,.5,2.8,-1),r.at(c+.45,o,.5,2.8);{let t=s,n=Math.abs(Math.sin(e*1.7));t.position.y=n*11,t.scale.set(1+(1-n)*.05,1-(1-n)*.06,1+(1-n)*.05),t.rotation.y=e*.4}}},"p-fir"(e,t){let n=e(v8(`stamp`,116,3,44)),r=h8();return e=>{r(e*.55+.34)&&t(`stamp`);let i=e*.55%1,a=i<.55?_8(i/.55):i<.66?1-((i-.55)/.11)**2:0;n.position.y=3.4+a*30,n.rotation.z=a*.16;let o=i>.66&&i<.76?Math.sin((i-.66)/.1*Math.PI)*.1:0;n.scale.set(1+o,1-o,1+o)}},"p-eyes"(e){let t=e(v8(`gaze`,0)),n=[[-96,58],[-62,100],[62,94],[102,46],[104,-60],[66,-94],[-60,-94],[-104,-48]];return e=>{let r=e/1.15,i=Math.floor(r),a=_8((r-i-.72)/.28),o=n[i%8],s=n[(i+1)%8];t.position.set(o[0]+(s[0]-o[0])*a,7+Math.sin(a*Math.PI)*5,o[1]+(s[1]-o[1])*a),t.scale.setScalar(1.25-.35*_8((r-i)/.6)+.3*a),t.rotation.y=e*.5}},"p-castle"(e,t){let n=h8(),r=[`wallR`,`wallB`,`wallY`].map(t=>e(v8(t))),i=e(v8(`pawn`,0));return e=>{let a=e=>_8(.5+Math.sin(e)*.9)-.5;r[0].rotation.y=r[2].rotation.y=a(e*.55)*.36,r[1].rotation.y=a(e*.45+1)*.5;let o=e/.8;n(o+.4)&&t(`hop`);let s=Math.floor(o),c=_8((o-s)/.6),l=e=>{let t=(e%18+18)%18;return .62+(t<9?t:18-t)/9*1.75},u=l(s)+(l(s+1)-l(s))*c;i.position.set(Math.sin(u)*102,Math.sin(c*Math.PI)*9,-18-Math.cos(u)*102)}},"p-midori"(e){let t=e(v8(`van`,0));return e=>{let n=e*.17;t.position.set(Math.cos(n)*126,.2+Math.abs(Math.sin(e*8))*.25,-18-Math.sin(n)*126),t.rotation.y=n}},"p-adaptfit"(e){let t=e(v8(`head`,0,0,-128));return e=>{t.position.x=Math.asin(Math.sin(e*.8))/(Math.PI/2)*98}},"p-lamp"(e){let t=Array.from({length:4},()=>e(v8(`float`,0))),n=[0,1,2].map(()=>e(v8(`koi`,0)));return e=>{t.forEach((t,n)=>{let r=(e*.035+n/4)%1,i=n*2.4;t.position.set(Math.cos(i)*(84+n*5)+Math.sin(e*.3+n)*8,6+r*150,-18-Math.sin(i)*(84+n*5)+Math.cos(e*.25+n*2)*8),t.scale.setScalar(Math.max(.001,.85*_8(r*8)*_8((1-r)*5))),t.rotation.z=Math.sin(e*.8+n)*.07}),n.forEach((t,n)=>{let r=e*(.5+n*.09)+n*2.1,i=15+n*5;t.position.set(-108+Math.cos(r)*i,.9,-14-Math.sin(r)*i*1.2),t.rotation.y=r+Math.sin(e*6+n)*.16})}},"p-poshak"(e){let t=e(v8(`ring`));return e=>{t.rotation.y=-e*.1}},"p-controller"(e){let t=[-102,102].map(t=>e(v8(`stick`,t,4,46))),n=[0,1,2,3].map(t=>e(v8(t%2?`btnB`:`btnA`,104+20*Math.cos(t*Math.PI/2),0,-42-20*Math.sin(t*Math.PI/2))));return e=>{t.forEach((t,n)=>{let r=e*1.3+n*2,i=.2+.14*Math.sin(e*.7+n);t.rotation.set(Math.sin(r)*i,0,Math.cos(r)*i)}),n.forEach((t,n)=>{t.position.y=-5.4*Math.max(0,Math.sin(e*3.2-n*Math.PI/2))**4})}},"p-comic"(e){let t=b8([[-140,96],[-60,98],[60,98],[140,96]],!1),n=e(v8(`carA`,0)),r=e(v8(`carB`,0));return e=>{for(let[i,a,o]of[[n,e*.11%1,1],[r,1-(e*.13+.4)%1,-1]])t.at(a,i,1.4+Math.abs(Math.sin(e*11))*.3,5.6,o),i.scale.setScalar(Math.max(.001,1.02*_8(a*12)*_8((1-a)*12)))}}},S8=new G,C8=new H,w8=Z(),T8=Z(),E8=Z(),ex={cone:{geo:`cone`,s:1.35,h:1,r:1.2,bounce:.35,light:1},pin:{geo:`pin`,s:1.55,h:1.9,r:1.5,bounce:.4,light:1.1},barrel:{geo:`barrel`,s:1.4,h:1,r:1.4,bounce:.25,light:.75},ball:{geo:`bball`,s:1.5,h:0,r:2.3,bounce:.78,light:1.25}},tx=class{world;list=[];m={};constructor(e){this.world=e}add(e,t){let n=ex[e],r=t.clone();r.y+=n.h?n.h*n.s:n.r,this.list.push({k:e,i:this.list.filter(t=>t.k===e).length,p:r,v:Z(),q:new H,w:Z(),p0:r.clone(),awake:!1,t:0,down:!1})}done(){for(let e of Object.keys(ex)){let t=this.list.filter(t=>t.k===e).length;if(!t)continue;let n=this.m[e]=new Ss(Q.play[ex[e].geo].geo,y1(),t);n.layers.enable(1),n.frustumCulled=!1,this.world.root.add(n)}for(let e of this.list)this.draw(e);for(let e in this.m)this.m[e].instanceMatrix.needsUpdate=!0}draw(e){let t=ex[e.k];S8.compose(w8.copy(e.p).sub(T8.set(0,t.h*t.s,0).applyQuaternion(e.q)),e.q,E8.setScalar(t.s)),this.m[e.k].setMatrixAt(e.i,S8)}hit(e,t,n=.3){let r=ex[e.k],i=t.length();e.v.copy(t).multiplyScalar(r.light*.85).add(Z((Math.random()-.5)*i*.3,i*n+5,(Math.random()-.5)*i*.3)),e.w.set((Math.random()-.5)*14,(Math.random()-.5)*8,(Math.random()-.5)*14),e.awake=!0,e.t=0,e.down=!0}push(e,t,n,r){let i=[],a=n.length()*r;if(n.lengthSq()<4)return i;for(let r of this.list){if(r.awake&&r.t<.4||(w8.copy(r.p).sub(e),w8.lengthSq()>(a+9)**2))continue;let o=Math.max(-4.6,Math.min(4.6,w8.dot(t)));w8.addScaledVector(t,-o),w8.length()<ex[r.k].r+1.5&&(this.hit(r,n,.28),i.push(r))}return i}shot(e,t,n){for(let r of this.list){w8.copy(r.p).sub(e);let i=Math.max(0,Math.min(n,w8.dot(t)));if(w8.addScaledVector(t,-i).lengthSq()<(ex[r.k].r+.5)**2)return this.hit(r,t.clone().multiplyScalar(24),.45),r}return null}update(e){let t=new Set;for(let n of this.list){if(!n.awake)continue;let r=ex[n.k];n.t+=e,n.v.y-=26*e;let i=n.v.length()*e;w8.copy(n.v).normalize();let a=i>.001?this.world.cast(n.p,w8,i+r.r*.8):null;if(a){let e=a.n,t=n.v.dot(e);t<0&&(n.v.addScaledVector(e,-t*(1+r.bounce)).multiplyScalar(.8),n.w.multiplyScalar(.72),n.k===`ball`&&n.w.set(n.v.z,0,-n.v.x).multiplyScalar(1/r.r)),n.p.addScaledVector(w8,Math.max(0,a.d-r.r*.8))}else n.p.addScaledVector(n.v,e);n.p.y<.4&&(n.p.y=.4,n.v.multiplyScalar(.9),n.v.y=Math.abs(n.v.y)*.3+1.5);let o=n.w.length();o>.01&&n.q.premultiply(C8.setFromAxisAngle(T8.copy(n.w).divideScalar(o),o*e)).normalize(),n.t>11?(n.awake=n.down=!1,n.p.copy(n.p0),n.q.identity(),n.v.set(0,0,0)):n.t>1.2&&n.v.lengthSq()<1.2&&a&&(n.v.set(0,0,0),n.w.set(0,0,0)),this.draw(n),t.add(this.m[n.k])}t.forEach(e=>e.instanceMatrix.needsUpdate=!0)}},nx=(e,t=!1)=>{let n=Q.mon[e],r=new ds(n.geo,y1());return r.layers.enable(1),t&&r.position.copy(n.pivot),r},rx=class{list=[];splash=()=>{};spout=()=>{};constructor(e){e.spec.monsters.forEach((t,n)=>{let r=new ni,i=Z(t.at[0],0,t.at[1]);e.root.add(r);let a={kind:t.kind,pos:i.clone(),r:24,name:``,boop:0,near:0,go:()=>{}};this.list.push(a);let o=e=>{a.near=e.distanceTo(a.pos)};if(t.kind===`nessie`){a.name=`Sea serpent`,a.r=22;let e=[nx(`nessie`),nx(`hump`),nx(`hump`),nx(`hump`),nx(`ntail`)];e.forEach(e=>{e.scale.setScalar(1.45),r.add(e)});let s=0,c=0;a.go=(r,l,u)=>{let d=14/t.r;c-=l,a.near<150&&c<=0&&s<=0&&(s=1,c=14),s=Math.max(0,s-l/3.4);let f=Math.sin(s*Math.PI);e.forEach((e,s)=>{let c=r*d-s*31/t.r+n,p=i.x+Math.cos(c)*t.r,m=i.z+Math.sin(c)*t.r,h=s?Math.sin(r*1.5-s*1.1)*2.6-.8:Math.sin(r*.8)*1.2+f*15;e.position.set(p,h,m);let g=Math.atan2(-Math.sin(c),Math.cos(c));if(s)e.rotation.y=g;else{a.pos.set(p,22+h,m),o(u);let t=Math.atan2(u.x-p,u.z-m)-g,n=Math.atan2(Math.sin(t),Math.cos(t)),i=a.near<260?Math.max(-1.1,Math.min(1.1,n)):0;e.userData.l=(e.userData.l??0)+(i-(e.userData.l??0))*Math.min(1,l*2.5),g+=e.userData.l,e.rotation.set(Math.sin(r*1.1)*.04-f*.15,g,Math.sin(r*.7)*.05)}s&&Math.random()<l*.5&&this.splash(Z(p,0,m),.7)})}}else if(t.kind===`whale`){a.name=`Whale`,a.r=24;let e=nx(`whale`),s=nx(`fluke`,!0);r.add(e,s),r.scale.setScalar(1.55);let c=0,l=7+n*3,u=3;a.go=(e,d,f)=>{let p=e*11/t.r+n*2,m=i.x+Math.cos(p)*t.r,h=i.z+Math.sin(p)*t.r;l-=d,u-=d,c<=0&&(l<=0||a.near<170&&l<8)&&(c=1,l=20+n*7%9,this.splash(Z(m,0,h),8));let g=-3.2+Math.sin(e*.7)*1.4,_=Math.sin(e*.7+1.4)*.05;if(c>0){let e=c;c=Math.max(0,c-d/3.3);let t=1-c;g=-14+62*Math.sin(t*Math.PI),_=-Math.cos(t*Math.PI)*.95,e>.05&&c<=.05&&this.splash(Z(m,0,h),12)}else u<=0&&(u=6+n,this.spout(Z(m+Math.sin(Math.atan2(-Math.sin(p),Math.cos(p)))*20,14,h+Math.cos(Math.atan2(-Math.sin(p),Math.cos(p)))*20)));r.position.set(m,g,h),r.rotation.set(_,Math.atan2(-Math.sin(p),Math.cos(p)),c>0?Math.sin(c*Math.PI)*.35:0,`YXZ`),s.rotation.x=Math.sin(e*1.9)*.32,a.pos.set(m,g+4,h),o(f)}}else if(t.kind===`octo`){a.name=`Captain Octopus`,a.r=26;let e=nx(`octo`),t=[0,1,2,3,4,5].map(()=>nx(`tentacle`));r.add(e,...t),r.scale.setScalar(1.6),r.position.copy(i);let n=0;a.go=(s,c,l)=>{a.pos.set(i.x,20,i.z),o(l),n+=(+(a.near<240)-n)*Math.min(1,c*2);let u=Math.atan2(l.x-i.x,l.z-i.z),d=Math.atan2(Math.sin(u-r.rotation.y),Math.cos(u-r.rotation.y));r.rotation.y+=d*Math.min(1,c*1.6),e.position.y=-2.4+Math.sin(s*1.2)*1.1+n*3;let f=1+Math.sin(s*2.4)*.03;e.scale.set(1/f,f,1/f),t.forEach((e,t)=>{let r=(t+.5)/6*6.283;e.rotation.set(Math.sin(s*1.4+t*1.3)*.13-n*(t%2?.28+Math.sin(s*7+t)*.16:0),r,0,`YXZ`),e.position.y=-1.5+Math.sin(s*1.1+t)*1})}}else{a.name=`Turtle`,a.r=25;let e=nx(`turtle`),s=[[13,-8,1],[-13,-8,-1],[11,9,1],[-11,9,-1]].map(([e,t,n])=>{let i=nx(`flipper`);return i.position.set(e,.6,-t),i.scale.set(n,1,1),r.add(i),{o:i,s:n,z:t}});r.add(e),r.scale.setScalar(1.5),a.go=(e,c,l)=>{let u=-e*5/t.r+n,d=i.x+Math.cos(u)*t.r,f=i.z+Math.sin(u)*t.r;r.position.set(d,-1.4+Math.sin(e*.8)*.8,f),r.rotation.set(Math.sin(e*.9)*.03,Math.atan2(Math.sin(u),-Math.cos(u)),Math.sin(e*.6)*.03),s.forEach(({o:t,s:n,z:r},i)=>{t.rotation.y=n*(Math.sin(e*1.5+(r>0?1.6:0))*.45-.15),t.rotation.z=n*Math.sin(e*1.5+i)*.18}),a.pos.set(d,8,f),o(l)};for(let e of s)e.s<0&&(e.o.material=i1({name:`paint`,side:1}))}a.go(0,.01,Z(0,900,0))})}update(e,t,n){for(let r of this.list)r.boop=Math.max(0,r.boop-t),r.go(e,t,n)}},ix=new Set([`uiux`,`uxr`,`comm`,`contact`,`fir`,`eyes`,`poshak`,`lamp`,`comic`]),ax=new G,ox=new H,sx=Z(),cx=Z(),lx=(e,t=y1(),n=!0)=>{let r=new ds(e,t);return n&&r.layers.enable(1),r},ux=(e,t,n,r=!0)=>{let i=new Ss(e,t,n);return r&&i.layers.enable(1),i},dx=class e{spec;root=new ni;solids=[];marks=[];targets=[];rings=[];portals=[];toys;monsters;duck;crater=null;ship=new ni;hull;clouds=new ni;sky=e6();sea;far=new ni;map=null;trunks=new Map;spin=[];lods=[];movers=[];constructor(e){this.spec=e,this.root.add(this.sky),this.makeSea(),this.makeClouds(),this.toys=new tx(this),e.isles.forEach((e,t)=>this.isle(e,t)),this.makeBalloons(),this.makeRings(),this.makeShip(),this.air(),this.monsters=new rx(this);let t=this.duck=new ni;t.add(lx(Q.play.duck.geo)),t.scale.setScalar(.42),t.position.copy(this.clear(Z(...e.duck),9)),this.root.add(t),this.toys.done(),this.root.updateMatrixWorld(!0)}isle(e,t){let n=f3[e.land],r=n.head,i=__[e.theme],a=new ni,o=s3(t*17+5);a.position.set(...e.at),a.rotation.y=e.turn,a.scale.setScalar(e.size);let s=lx(n.geo,r.made?y1():(e=>v3[e]??=(e=>i1({name:`land`,uniforms:{uG0:{value:v_(e.grass[0])},uG1:{value:v_(e.grass[1])},uG2:{value:v_(e.grass[2])},uR0:{value:v_(e.rock[0])},uR1:{value:v_(e.rock[1])},uR2:{value:v_(e.rock[2])},uS0:{value:v_(e.sand[0])},uS1:{value:v_(e.sand[1])},uP:{value:v_(e.path)}},head:`uniform vec3 uG0, uG1, uG2, uR0, uR1, uR2, uS0, uS1, uP;
`,frag:`
    // vC.r grass, vC.g path; the beach is wherever land is close to the water
    float dist = length(vW - uCam), nearK = smoothstep(700., 120., dist); vec4 lo = texture(uNoise, vW.xz * .0021), mi = texture(uNoise, vW.xz * .0085 + .3); float fine = (tri(uNoise, vW * .05, n).g - .5) * nearK * .8;
    float bch = smoothstep(9., 5.5, vW.y + (mi.b - .5) * 6.); vec3 fn = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(fn, n) < 0.) fn = -fn;
    float soft = .07, wob = (mi.b - .5) * .35 + fine * .5, gr = smoothstep(.5 - soft, .5 + soft, vC.r * smoothstep(.60, .84, n.y + wob * .55));
    // grass hangs over the lip of every cliff in uneven tongues
    float tongue = texture(uNoise, vec2((vW.x + vW.z) * .012, vW.y * .0016)).b + fine * .4; gr = max(gr, smoothstep(.5 - soft, .5 + soft, vC.r * 1.15 + (tongue - .62) * 1.2) * step(.05, vC.r) * smoothstep(-.35, .0, n.y));
    float pa = lo.r * .7 + mi.r * .3 + fine * .16; vec3 grass = mix(uG1, uG0, mix(smoothstep(.32, .64, pa), smoothstep(.46, .49, pa), .4)); grass = mix(grass, uG2, smoothstep(.54, .66, mi.b * .7 + lo.b * .3) * .55); grass *= 1. + fine * .26;
    float blades = texture(uNoise, vW.xz * .11).a * texture(uNoise, vW.xz * .043).g; grass = mix(grass, uG0 * 1.10, smoothstep(.30, .42, blades) * smoothstep(170., 40., dist) * .55);
    float band = vW.y * .055 + lo.g * 1.6 + mi.b * .35, st = abs(fract(band) * 2. - 1.), upk = fn.y + fine * .7;
    vec3 rock = mix(uR1, uR0, smoothstep(-.12, .42, upk)); rock = mix(rock, uR2, smoothstep(-.05, -.60, upk) * .75); rock = mix(rock, uR2, mix(smoothstep(.45, 1., st), smoothstep(.84, .90, st), .4) * .30); rock *= 1. + fine * .35;
    vec3 sand = mix(uS1, uS0, mi.r); float be = smoothstep(.5 - soft, .5 + soft, bch + wob * .3) * smoothstep(.35, .7, n.y + .1); base = mix(rock, grass, gr); base = mix(base, sand, be); float wet = smoothstep(2.4, .3, vW.y) * step(-3., vW.y); base = mix(base, base * .74, wet);
    float pk = smoothstep(.5 - .05, .5 + .05, vC.g + wob * .3) * step(.3, n.y); base = mix(base, uP * (1. + fine * .12), pk);
    float rk = (1. - gr) * (1. - be); vec3 nn = normalize(mix(n, fn, rk * .9)); vec3 c = lit(base, nn, shadowAt(vW, n), ao, vW);
  `}))(__[e]))(e.theme));a.add(s),this.root.add(a),a.updateMatrixWorld(!0);let c=n.geo.boundingSphere;this.solids.push({mesh:s,inv:s.matrixWorld.clone().invert(),bvh:n.bvh,c:c.center.clone().applyMatrix4(s.matrixWorld),r:c.radius*e.size,s:e.size,ground:!0});let l={c:Z(...e.at),hi:[],lo:[],r:c.radius*e.size};this.lods.push(l);let u=(e,t,n)=>Z(e,t,n).applyMatrix4(a.matrixWorld),d=e=>(l.hi.push(e),a.add(e),e),f=(t,n)=>{let r=this.cast(u(t,400,n),Z(0,-1,0),1400);return r?(u(t,400,n).y-r.d-e.at[1])/e.size:0},p=r.pads[0],m=r.pads[1],h=[],g=[],_=null,v=[];if(p&&r.made){let[t,n,r,,,i]=p,o=u(t,n,r+i*.95),s=u(t,n,r-i*.6),c=u(t,n,r+i*.14);_={a:o,b:s,dir:s.clone().sub(o).normalize(),r:i*e.size,one:!0,stopAB:c,stopBA:c,look:u(m[0],n,m[2])};let l=lx(function(e){let t=[],n=(...e)=>{for(let n=0;n<6;n+=2)t.push(e[n],0,e[n+1])},r=(e,t,r=64,i=0)=>{for(let a=0;a<r;a++){if(i&&a%i===0)continue;let o=a/r*6.2832,s=(a+1)/r*6.2832,c=(e,t)=>[Math.sin(t)*e,Math.cos(t)*e],[l,u]=c(e,o),[d,f]=c(t,o),[p,m]=c(t,s),[h,g]=c(e,s);n(l,u,d,f,p,m),n(l,u,p,m,h,g)}};r(e*.9,e*.95),r(e*.44,e*.48,48,4);for(let t of[.72,.3,-.12])for(let r of[-1,1]){let i=e*.15,a=e*.075,o=t*e;n(0,o-i,0,o-i+a,r*i,o+a),n(0,o-i,r*i,o,r*i,o+a),n(0,o-i,r*i,o+a,r*i,o)}let i=new so,a=t.length/3;return i.setAttribute(`position`,new ba(t,3)),i.setAttribute(`normal`,new ba(t.map((e,t)=>+(t%3==1)),3)),i.setAttribute(`aColor`,new _a(new Float32Array(a*4).fill(1),4)),i.setAttribute(`aFx`,new _a(new Float32Array(a*2),2)),i}(i),(e=>t6[+e]??=i1({name:`spot`+ +e,offset:-3,side:2,frag:`n = vec3(0., 1., 0.); base = `+(e?`vec3(.93, .33, .08)`:`vec3(1., .985, .94)`)+`; vec3 c = lit(base, n, shadowAt(vW, n), 1., vW);`}))(ix.has(e.id)),!1);l.position.set(t,n+.16,r),a.add(l);let f=ux(Q.play.edge.geo,y1(),12);for(let e=0;e<12;e++){let a=e/12*6.2832;ax.compose(Z(t+Math.sin(a)*i*.985,n,r+Math.cos(a)*i*.985),ox.identity(),Z(1.2,1.2,1.2)),f.setMatrixAt(e,ax)}f.computeBoundingSphere(),d(f);let h=this.toys;if(e.kind===`cat`)for(let e=0;e<4;e++)for(let a=0;a<=e;a++)h.add(`pin`,u(t+i*.58+(a-e/2)*2.7,n,r-i*.34-e*2.5));if(e.kind===`project`)for(let e of[-1.2,-.52,.52,1.2])g.push([t+Math.sin(e)*40,r-Math.cos(e)*40,t+Math.sin(e)*74,r-Math.cos(e)*74,21]);e.kind===`project`&&[-1.2,-.52,.52,1.2].forEach((i,o)=>v.push(this.board(a,e,o,t+Math.sin(i)*86,n-.2,r-Math.cos(i)*86,-i)))}else if(p){let[t,n,r,i,,s]=p,c=e.kind===`cat`,l=u(t,n,r),f=u(i,n,r),v=f.clone().sub(l).normalize(),y=c?i-66:0,b=u(y,n,r),x=c?b:u(0,n,r);_={a:l,b:f,dir:v,r:s*e.size,one:c,stopAB:b,stopBA:x,look:u(m?m[0]:0,n,m?m[2]:r-60)},g.push([t-70,r,i+70,r,15]),m&&g.push([y,r,m[0],m[2],20]);let S=lx(function(e,t){let n=[],r=(e,t,r,i)=>{n.push(e-r,0,t+i,e+r,0,t+i,e+r,0,t-i,e-r,0,t+i,e+r,0,t-i,e-r,0,t-i)};for(let t=-e+34;t<=e-34;t+=19)r(t,0,4.6,.55);for(let n of[-1,1])for(let i=-3;i<=3;i++)i&&r(n*(e-6),i*t*.15,6,t*.042);for(let n of[-1,1])r(0,n*t*.62,e,.28);let i=new so,a=n.length/3;return i.setAttribute(`position`,new ba(n,3)),i.setAttribute(`normal`,new ba(n.map((e,t)=>+(t%3==1)),3)),i.setAttribute(`aColor`,new _a(new Float32Array(a*4).fill(1),4)),i.setAttribute(`aFx`,new _a(new Float32Array(a*2),2)),i}((i-t)/2+6,s),n6??=i1({name:`stripes`,offset:-3,frag:`if (texture(uNoise, vW.xz * .09).a > .70) discard; base = vec3(1., .985, .94); gl_FragColor = vec4(fogged(lit(base, n, shadowAt(vW, n), 1., vW), vW), .1); return; vec3 c;`}),!1);S.position.set((t+i)/2,n+.12,r),d(S);let C=new yc(2,2);C.rotateX(-Math.PI/2),x1(C,`#ffffff`);let w=new ds(C,(e=>r6[e]??=i1({name:`strip`,offset:-2,uniforms:{uPath:{value:a3(__[e].path)}},head:`uniform vec3 uPath;
`,frag:`vec4 q = texture(uNoise, vW.xz * .035), q2 = texture(uNoise, vW.xz * .012 + .3); if (max(abs(vL.x) * 1.04 + (q.b - .5) * .05, abs(vL.z) + (q.b - .5) * .55) > .96) discard; base = uPath * (.90 + .16 * q2.r) * (1. - .10 * step(.62, q.g)); base = mix(base, base * .84, smoothstep(.30, .12, abs(vL.z)) * .7); vec3 c = lit(base, n, shadowAt(vW, n), 1., vW);`}))(e.theme));w.position.set((t+i)/2,n+.06,r),w.scale.set((i-t)/2+16,1,s*.84),a.add(w);let T=Math.floor((i-t)/16),E=ux(Q.play.edge.geo,y1(),(T+1)*2);for(let e=0;e<=T;e++)for(let i of[0,1])ax.compose(Z(t+e*16+2,n,r+(i?1:-1)*s*.86),ox.identity(),Z(1.2,1.2,1.2)),E.setMatrixAt(e*2+i,ax);E.computeBoundingSphere(),d(E);let D=new ni,O=lx(Q.play.sock.geo);D.add(lx(Q.play.windsock.geo),O),O.position.copy(Q.play.sock.pivot),D.position.set(t+16,n-.1,r+s*.98),d(D);let ee=o()*9;this.movers.push(t=>{O.rotation.y=1.1+Math.sin(t*.7+ee)*.35-e.turn,O.rotation.x=Math.sin(t*3.1+ee)*.1}),h.push([t+16,r+s,8]);let k=this.toys,A=(e,t)=>u(e,n,t);for(let e=0;e<5;e++)k.add(`cone`,A(t+40+e*4.4,r+s*.72));for(let e=0;e<3;e++)k.add(`cone`,A(i-30-e*4.4,r-s*.7));if([[0,0],[2.2,0],[1.1,1.9]].forEach(([e,n])=>k.add(`barrel`,A(t+74+e,r+s*.74+n))),e.kind!==`cat`){let e=0;for(let t=0;t<4;t++)for(let n=0;n<=t;n++)e++,k.add(`pin`,A(i-14+t*2.5,r+(n-t/2)*2.7))}if(k.add(`ball`,A(t+100,r-s*.7)),k.add(`ball`,A(t+106,r-s*.74)),e.kind===`home`||e.kind===`fun`){let e=lx(Q.play.ramp.geo);e.position.set(i-52,n-.1,r+s*.56),e.rotation.y=Math.PI/2,e.scale.set(.8,1,1),this.solid(d(e),!0)}}e.kind===`cat`&&this.portal(e.id,a,e,0,50,m[2],2.1),e.kind===`back`&&this.portal(`main`,a,e,0,f(0,0)-.8,0,1.9);let y=(e,t)=>!h.some(n=>Math.hypot(e-n[0],t-n[1])<n[2])&&!g.some(([n,r,i,a,o])=>{let s=i-n,c=a-r,l=Math.max(0,Math.min(1,((e-n)*s+(t-r)*c)/(s*s+c*c)));return Math.hypot(e-n-s*l,t-r-c*l)<o}),b=r.trees.filter(e=>y(e[0],e[2])),x=e.land===`f4`?.55:1;for(let t=0;t<2;t++){let n=b.filter((e,n)=>(n%5<3?0:1)===t);if(!n.length)continue;let r=n.map(()=>{let e=o();return i.leaves[t===1&&e<.7?3:e<.58?0:e<.8?1:2]}),s=n.map(()=>[o()*7,.85+o()*.3]);n.forEach(([t,n,i,a],o)=>{let s=u(t,n,i),c=`${Math.floor(s.x/32)},${Math.floor(s.z/32)}`,l=this.trunks.get(c);l||this.trunks.set(c,l=[]),l.push([s.x,s.y,s.z,a*x*e.size,r[o][0]])});for(let[e,o]of[[i.trees[t],l.hi],[`far`+(t+1),l.lo]]){let t=(Q.trees[e]??Q.play[e]).geo,i=new so;for(let e in t.attributes)e!==`aDark`&&i.setAttribute(e,t.attributes[e]);i.setIndex(t.index);let c=ux(i,x3(),n.length,o===l.hi),u=new Float32Array(n.length*3);n.forEach(([e,t,n,i],a)=>{ax.compose(Z(e,t-.3,n),ox.setFromAxisAngle(o3,s[a][0]),Z(1,1,1).multiplyScalar(i*x*s[a][1])),c.setMatrixAt(a,ax),c.setColorAt(a,a3(r[a][0]));let o=a3(r[a][1]);u.set([o.r,o.g,o.b],a*3)}),i.setAttribute(`aDark`,new ms(u,3)),c.computeBoundingSphere(),o.push(c),a.add(c)}}let S=e.land===`f4`?[]:r.rocks.filter(e=>y(e[0],e[2]));if(S.length){let e=ux(Q.village.rock.geo,y1(),S.length);S.forEach(([t,n,r,i],a)=>{ax.compose(Z(t,n,r),ox.setFromAxisAngle(o3,o()*7),Z(i*1.3,i*(1+o()),i*1.3)),e.setMatrixAt(a,ax)}),e.computeBoundingSphere(),d(e)}let C=r.houses.filter(e=>y(e[0],e[2])).slice(0,e.kind===`home`?20:e.kind===`contact`?6:3);if(C.length&&e.kind!==`bare`){let e=[`h1`,`h2`,`h3`],t=[[],[],[]];C.forEach((e,n)=>t[n%3].push(e)),t.forEach((t,n)=>{if(!t.length)return;let r=ux(Q.village[e[n]].geo,y1(),t.length);t.forEach(([e,t,n,i],a)=>{ax.compose(Z(e,t,n),ox.setFromAxisAngle(o3,i+Math.PI/2),Z(1.1,1.1,1.1)),r.setMatrixAt(a,ax)}),r.computeBoundingSphere(),l.lo.push(r),d(r)})}if(m&&!r.made)for(let e=0;e<7;e++){let t=e/7*6.283+.4,n=m[0]+Math.cos(t)*m[5]*.92,r=m[2]+Math.sin(t)*m[5]*.92;if(!y(n,r))continue;let i=lx(Q.village.lamp.geo);i.position.set(n,m[1]-.2,r),d(i)}let w=c.radius*e.size,T=m?m[1]:0,E=(t,n,r,i,o,s,c=!0)=>{let l=lx(t);return l.position.set(n,r,i),l.scale.setScalar(o/e.size),l.rotation.y=s,a.add(l),c&&this.solid(l),l};if(e.kind===`cat`)E(Q.cats[e.id].geo,m[0],T-.4,m[2],1.45,0);else if((e.kind===`project`||e.kind===`home`||e.kind===`contact`)&&(E(Q.marks[e.id].geo,m[0],T-.4,m[2],e.kind===`home`?1.6:e.kind===`project`?1.7:1.5,((e,t)=>p&&!r.made?Math.atan2(-e,p[2]-t)*.6:0)(m[0],m[2])),e.id===`poshak`)){let e=lx(Q.marks.wheel.geo),t=a.children[a.children.length-1];e.position.copy(Q.marks.wheel.pivot),t.add(e),this.spin.push({o:e,ax:`z`,v:.25})}if(e.id===`pop`){E(Q.play.tent.geo,m[0]-13,T-.3,m[2]+4,1.25,.3);let e=E(Q.play.ferris.geo,m[0]+17,T-.3,m[2]-8,1.35,.25),t=lx(Q.play.fwheel.geo);t.position.copy(Q.play.fwheel.pivot),e.add(t);let n=Array.from({length:10},()=>{let t=lx(Q.play.cabin.geo);return e.add(t),t});this.movers.push(e=>{let r=e*.16;t.rotation.z=-r,n.forEach((t,n)=>{let i=r+n/10*6.2832;t.position.set(Math.sin(i)*16.2,21+Math.cos(i)*16.2,0),t.rotation.z=Math.sin(e*1.3+n)*.06})})}if(e.id===`race`){E(Q.play.gate.geo,40,p[1]+14,p[2],1.35,Math.PI/2);for(let e=0;e<3;e++){let t=lx(Q.play.umbrella.geo);t.position.set(m[0]-18+e*17,T,m[2]+6),d(t)}}if(e.id===`fire`&&(this.crater={p:u(0,f(0,-52),-52),r:44*e.size}),e.id===`duck`||e.land===`s3`&&e.theme===`beach`){let t=e.id===`duck`,n=new ni,r=lx(Q.play.duck.geo);n.add(r),n.scale.setScalar((t?3.4:1)/e.size),n.rotation.y=.4,a.add(n),n.updateMatrixWorld(!0),t&&(this.solid(r),this.big=r);let i=-1.2/e.size*(t?1.4:1);this.movers.push(e=>{n.position.y=i+Math.sin(e*.9)*.5,n.rotation.z=Math.sin(e*.7)*.035,n.rotation.x=Math.sin(e*.55+1)*.03})}if(e.land===`s3`)for(let e=0;e<5;e++){let t=e*1.27+.5,n=Math.cos(t)*r.half*.5,i=Math.sin(t)*r.half*.5,a=f(n,i);if(a<1.5||a>14)continue;let s=lx(Q.play.umbrella.geo);s.position.set(n,a,i),s.rotation.y=o()*6,d(s),this.toys.add(`ball`,u(n+6,a+1.6,i+3))}if(e.kind===`home`){[1,2,3].forEach((t,n)=>{let r=lx(Q.flyer.body.geo,o1(p_[t]));r.position.set(-70+n*17,p[1]+1.69/e.size,p[2]-p[5]*.6),r.scale.setScalar(1/e.size),r.rotation.y=Math.PI+.5,d(r);for(let e of[`AL`,`AR`,`elevator`,`rudder`,`prop`]){let t=lx(Q.flyer[e].geo,r.material);t.position.copy(Q.flyer[e].pivot),r.add(t)}});let t=new ni,n=lx(Q.village.sails.geo);n.position.copy(Q.village.sails.pivot),t.add(lx(Q.village.mill.geo),n);let r=m[0]+84,i=m[2]+2;t.position.set(r,f(r,i)-.4,i),t.scale.setScalar(1.35),t.rotation.y=.5,d(t),this.spin.push({o:n,ax:`z`,v:.8})}let D=x8[e.land];if(D){let t=[],n=Z(...e.at),r=D(e=>(t.push(e),d(e)),e=>this.cue(e,n));r(0,0),this.movers.push((e,n)=>{t[0].visible&&r(e,n)})}if((e.land===`s1`||e.land===`s4`)&&this.harbour(a,r,t,d,f),e.kind!==`bare`){let t=n.geo.boundingBox.max.y*e.size+e.at[1],r=e.kind===`back`?this.portals[this.portals.length-1].pos.clone():p?u((p[0]+p[3])/2,p[1],p[2]):Z(...e.at);this.marks.push({id:e.id,isle:e,pos:r,top:e.kind===`cat`?this.portals[this.portals.length-1].pos.y+44:e.kind===`back`?r.y+42:e.kind===`project`?e.at[1]+66:e.kind===`contact`?e.at[1]+62:Math.max(t,e.at[1]+58),found:!1,strip:_,R:w,boards:v,...this.name(e.id)})}}big=null;name(e){let t=Q.titles[e].geo,n=t.boundingBox,r=new ds(t,T3()),i=new ds(t,w3??=i1({name:`hull`,side:1,vert:`w = m * vec4(p + n * .055, 1.);`,frag:`vec3 c = vec3(.23, .12, .22); gl_FragColor = vec4(mix(fogged(c, vW), c, .78), .1); return;`}));return r.frustumCulled=i.frustumCulled=!1,r.add(i),this.root.add(r),{title:r,w:n.max.x-n.min.x,h:n.max.y-n.min.y,o:0}}names(e,t,n){let r=t.getWorldDirection(Z()),i=2*Math.tan(t.fov*Math.PI/360),a=[],o=e=>e.isle.kind===`cat`||e.isle.kind===`project`?0:e.isle.kind===`contact`||e.isle.kind===`back`?700:1700,s=this.marks.map(e=>{let n=t.position.distanceTo(e.pos),i=Math.max(13,Math.min(150,n*.046))*(e.h>1.5?1.42:1),a=e.title.position.set(e.pos.x,e.top+Math.min(9,3+n*.004),e.pos.z);return{m:e,d:n,H:i,z:sx.copy(a).sub(t.position).dot(r)}}).sort((e,t)=>e.d+o(e.m)-t.d-o(t.m));for(let{m:r,d:o,H:c,z:l}of s){let s=l>8&&r.pos.distanceTo(n)>(r.isle.kind===`back`?90:170)&&!this.quiet&&!(r.isle.kind===`fun`&&o>2600),u=r.title;if(s){sx.copy(u.position).setY(u.position.y+c/2).project(t);let e=c/(l*i)*2.1,n=e*r.w/r.h/t.aspect;(s=!a.some(([t,r,i,a])=>Math.abs(t-sx.x)<(i+n)/2&&Math.abs(r-sx.y)<(a+e)/2))&&a.push([sx.x,sx.y,n,e])}if(r.o+=(+!!s-r.o)*(e?1-Math.exp(-9*e):1),u.visible=r.o>.02,!u.visible)continue;u.rotation.y=Math.atan2(t.position.x-r.pos.x,t.position.z-r.pos.z);let d=sx.copy(u.position).sub(t.position).length(),f=Math.min(1,(120+d*.02)/d);u.position.copy(t.position).addScaledVector(sx,f),u.scale.setScalar(c/r.h*f*r.o)}}friends(e){return[`Sea serpent`,`Whale`,`Captain Octopus`,`Turtle`].filter(t=>e.has(t)).length}quiet=!1;cue=()=>{};solid(e,t=!1,n=!1){e.updateWorldMatrix(!0,!1);let r=e.geometry.boundingSphere,i=e.getWorldScale(sx).x;this.solids.push({mesh:e,inv:e.matrixWorld.clone().invert(),bvh:_3(e.geometry),c:r.center.clone().applyMatrix4(e.matrixWorld),r:r.radius*i*1.02,s:i,ground:t,portal:n})}portal(e,t,n,r,i,a,o){let s=new ni,c=lx(Q.play.portal.geo),l=new cc(14.7,48);x1(l,`#ffffff`);let u=new ds(l,(e=>i1({name:`portal`,side:2,uniforms:{uA:{value:a3(__[e].tint)},uB:{value:a3(__[e].tint2)},uD:{value:a3(__[e].top)}},head:`uniform vec3 uA, uB, uD;
`,frag:`
  vec2 q = vL.xy / 14.7; float r = length(q), a = atan(q.y, q.x); float sw = a * 3. + 9. * sqrt(r) - uTime * 2.6; float s1 = .5 + .5 * sin(sw + texture(uNoise, q * .2 + uTime * .02).r * 4.), s2 = .5 + .5 * sin(a * 5. - r * 14. + uTime * 3.4);
  vec3 c = mix(uD, uA, smoothstep(.35, .5, s1)); c = mix(c, uB, smoothstep(.62, .7, s2 * .55 + s1 * .5)); c = mix(c, vec3(1., .99, .94), smoothstep(.34, .0, r) + smoothstep(.90, .97, r) * .7); gl_FragColor = vec4(c * 1.08, .1); return;`}))(e===`main`?`main`:n.theme));u.position.y=11.5,s.add(c,u),s.position.set(r,i,a),s.scale.setScalar(o/n.size),t.add(s),s.updateWorldMatrix(!0,!0),this.solid(c,!1,!0),this.portals.push({to:e,pos:Z(0,11.5,0).applyMatrix4(s.matrixWorld),n:Z(0,0,e===`main`?-1:1).transformDirection(t.matrixWorld),r:14.7*o,disc:u})}board(e,t,n,r,i,a,o){let s=new ni,c=lx(Q.play.board.geo),l=new yc(22.2,13.9);x1(l,`#ffffff`);let u=n?new au().load(`./b/${t.id}-${n-1}.webp`):new rc(this.words(t.id));u.anisotropy=8;let d=new ds(l,(e=>i1({name:`picture`,uniforms:{uPic:{value:e}},head:`uniform sampler2D uPic; varying vec2 vUv2;
`,vhead:`varying vec2 vUv2;
`,vert:`vUv2 = uv;`,frag:`vec3 t = texture(uPic, vUv2).rgb, c = t * mix(.86, 1.02, shadowAt(vW, n)); gl_FragColor = vec4(mix(fogged(c, vW), c, .5), 1.); return;`}))(u));return d.position.set(0,12.2,.9),s.add(c,d),s.position.set(r,i,a),s.rotation.y=o,s.scale.setScalar(1.72),e.add(s),s.updateWorldMatrix(!0,!0),this.solid(c),{p:Z(0,12.2,.9).applyMatrix4(s.matrixWorld),n:Z(0,0,1).transformDirection(s.matrixWorld),w:38.184*t.size,h:23.908*t.size}}words(e){let t=document.createElement(`canvas`),n=t.width=1152,r=t.height=720,i=t.getContext(`2d`),a=S4[e],o=C4[e],s=`'DM Sans', sans-serif`;i.fillStyle=`#e8501a`,i.fillRect(0,0,n,r),i.fillStyle=`#fff7e8`,i.textBaseline=`alphabetic`;let c=(e,t,n)=>{let r=n;do i.font=`800 ${r}px 'Gabarito Variable', Gabarito, sans-serif`;while(i.measureText(e).width>t&&(r-=4)>40);return r},l=(e,t)=>{let n=[],r=``;for(let a of e.split(` `))r&&i.measureText(r+` `+a).width>t?(n.push(r),r=a):r=r?r+` `+a:a;return n.push(r),n};i.font=`700 32px ${s}`,i.fillText(S4[a.cat].title,64,92);let u=c(a.title,n-128,156);i.fillText(a.title,60,122+u*.86);let d=122+u*.86+62;i.font=`700 38px ${s}`,i.fillText(a.sub,64,d),d+=66,i.font=`500 35px ${s}`;for(let e of l(o.line,n-128))i.fillText(e,64,d),d+=47;return i.fillStyle=`#33222f`,i.fillRect(0,r-150,n,150),o.made.forEach(([e,t],n)=>{let a=64+n*520;i.fillStyle=`#ffb48a`,i.font=`700 25px ${s}`,i.fillText(e,a,r-98),i.fillStyle=`#fff7e8`,i.font=`700 28px ${s}`,l(t,470).slice(0,2).forEach((e,t)=>i.fillText(e,a,r-62+t*34))}),t}makeSea(){let e=this.spec.key===`main`,t=e?1024:640,n=e?3500:2200,r=new Uint8Array(t*t*4),i=n*2/t;for(let e=0;e<t*t;e++)r[e*4]=255,r[e*4+3]=255;let a=Z(...__[this.spec.key].sun).normalize();for(let e of this.spec.isles){let o=e.size,s=f3[e.land].head.shore,[c,l,u]=e.at,d=Math.cos(e.turn),f=Math.sin(e.turn),p=e=>Math.max(0,Math.min(t-1,e));if(s){let e=s.half*o*1.42,a=p(Math.floor((c-e+n)/i)),l=p(Math.ceil((c+e+n)/i)),m=p(Math.floor((u-e+n)/i)),h=p(Math.ceil((u+e+n)/i));for(let e=m;e<=h;e++)for(let p=a;p<=l;p++){let a=(p+.5)*i-n-c,l=(e+.5)*i-n-u,m=(a*d-l*f)/o,h=(a*f+l*d)/o,g=(m/s.half*.5+.5)*(s.n-1),_=(-h/s.half*.5+.5)*(s.n-1);if(g<0||_<0||g>=s.n-1||_>=s.n-1)continue;let v=g|0,y=_|0,b=g-v,x=_-y,S=(e,t)=>s.d[t*s.n+e],C=((S(v,y)*(1-b)+S(v+1,y)*b)*(1-x)+(S(v,y+1)*(1-b)+S(v+1,y+1)*b)*x)*o,w=(e*t+p)*4;r[w]=Math.min(r[w],Math.max(0,Math.min(255,(C+40)*2)))}}else if(e.land!==`f4`){let e=128*o,s=c-a.x/a.y*l,d=u-a.z/a.y*l;for(let a=p((d-e*1.3+n)/i|0);a<=p((d+e*1.3+n)/i|0);a++)for(let o=p((s-e*1.3+n)/i|0);o<=p((s+e*1.3+n)/i|0);o++){let c=Math.hypot((o+.5)*i-n-s,(a+.5)*i-n-d)/e,l=(a*t+o)*4+1;r[l]=Math.max(r[l],Math.max(0,Math.min(1,(1.15-c)/.3))*255)}}}let s=new ps(r,t,t);s.magFilter=o,s.minFilter=c,s.generateMipmaps=!0,s.needsUpdate=!0,this.sea=function(e,t){if(!E3){(E3=new cc(7600,96)).rotateX(-Math.PI/2);let e=E3.attributes.position.count;E3.setAttribute(`aColor`,new _a(new Float32Array(e*4).fill(1),4)),E3.setAttribute(`aFx`,new _a(new Float32Array(e*2),2))}let n=new ds(E3,i1({name:`sea`,uniforms:{uShore:{value:e},uHalf:{value:t},uMap:{value:0}},head:`uniform sampler2D uShore, uDeep; uniform vec3 uDeepAt; uniform float uHalf, uMap; uniform vec3 uSea0, uSea1, uSea2, uFoam;
`,frag:`
    vec2 p = vW.xz; float dist = length(vW - uCam); vec2 uv = p / uHalf * .5 + .5; vec4 m = max(abs(uv.x - .5), abs(uv.y - .5)) < .5 ? texture(uShore, uv) : vec4(1., 0., 0., 1.); float d = m.r * 127.5 - 40., shade = m.g, T = uTime; n = vec3(0., 1., 0.); vec3 v = normalize(uCam - vW);
    vec4 a = texture(uNoise, p * .0042 + T * vec2(.0035, .002)), b = texture(uNoise, p * .0061 - T * vec2(.0026, .0041) + .4), big = texture(uNoise, p * .00055); if (uMap > .5) big = vec4(.75); float sh = min(1. - shade * .8, shadowAt(vW, n)); vec3 c; float nr = smoothstep(1800., 100., dist) * (1. - uMap);
    float dd = d + (a.r - .5) * 24.; c = mix(uSea0, uSea1, mix(smoothstep(4., 56., dd), step(24., dd), .35)); c = mix(c, uSea2, smoothstep(40., 130., dd + big.r * 60.) * .85);
    // long painted strokes, and the thin bright web of a cartoon sea closer to you
    float str = (texture(uNoise, vec2(p.x * .010 + T * .004, p.y * .0032)).b - .5) + (texture(uNoise, vec2(p.x * .026 - T * .006, p.y * .009)).b - .5) * .7; c = mix(c, mix(uSea0, vec3(1.), .22), smoothstep(.12, .22, str) * .30 * nr); c *= 1. - smoothstep(.05, .30, -str) * .15 * nr;
    // looking down: dark holes in the sea floor, and the shapes of whatever swims there, bent by the waves
    float dive = smoothstep(.05, .40, v.y) * (1. - uMap) * smoothstep(4., 46., d); c = mix(c, uSea2 * .55, smoothstep(.50, .30, big.g + (a.b - .5) * .12) * smoothstep(90., 126., d) * dive * .75); float gd = 0.;
    vec2 dq = (p - v.xz / max(v.y, .22) * 13. - uDeepAt.xy) / max(uDeepAt.z, 1.) + (vec2(a.r, b.g) - .5) * .014; if (uDeepAt.z > 1. && dive > .01 && max(abs(dq.x), abs(dq.y)) < 1.) { vec2 t = vec2(dq.x, -dq.y) * .5 + .5; vec4 s = texture(uDeep, t) * .36; for (int i = 0; i < 4; i++) s += texture(uDeep, t + (vec2(float(i & 1), float(i >> 1)) - .5) * .007) * .16; float ed = smoothstep(1., .86, max(abs(dq.x), abs(dq.y))) * dive; c = mix(c, uSea2 * .20, s.r * ed * .88); gd = s.g * ed; }
    float web = smoothstep(.024, .012, abs(a.r - b.r)) * smoothstep(1100., 200., dist) * (1. - uMap); c = mix(c, mix(c, uFoam, .55), web * step(8., d) * .8);
    float f1 = smoothstep(5.2, 3.6, d + (a.b - .5) * 10. + sin(T * .9 + a.r * 8.) * 1.6), ln = fract(d / 17. - T * .09 + a.b * .9), f2 = smoothstep(.15, .10, ln) * smoothstep(48., 12., d) * smoothstep(.34, .42, b.r) * step(d, 48.); c = mix(c, uFoam, max(f1, f2 * .75)); c = mix(c, c * mix(uShade, vec3(1.), .15), (1. - sh) * .6);
    vec3 r = reflect(-v, normalize(vec3((a.g - .5) * .22, 1., (b.g - .5) * .22))); r.y = abs(r.y); float fr = pow(1. - max(0., v.y), 4.); c = mix(c, sky(r), fr * .66 + .05); float gl = dot(r, uSun); c = mix(c, uSunCol * 1.05, min(.86, pow(max(0., gl), 60.) * .8 + smoothstep(.985, .990, gl) * .3) * sh * (1. - uMap));
    c += vec3(.30, 1., .88) * gd * (.42 + .9 * uNight);
    // at night the water itself gives light: in the web of the waves, on every beach and behind your plane
    if (uNight > .01) { float wk = length(p - uWho.xz), pl = step(.70, texture(uNoise, p * .06 + T * .01).a) * smoothstep(520., 60., dist); c += uNight * (vec3(.03, .46, .52) * web * 1.1 + vec3(.05, .60, .60) * max(f1, f2 * .5) * .55 + vec3(.06, .78, .70) * smoothstep(75., 0., wk) * smoothstep(80., 6., uWho.y) * (.25 + web * 1.2 + pl) + vec3(.10, .70, .72) * pl * .16); }`}));return n.frustumCulled=!1,n.renderOrder=-5,n}(s,n),this.root.add(this.sea)}makeClouds(){let e=s3(11),t=this.spec.key===`main`,n=t?6400:4600;[`cloud1`,`cloud2`,`cloud3`].forEach((r,i)=>{let a=t?20:12,o=ux(Q.clouds[r].geo,S3(),a,!1),s=[];for(let t=0;t<a;t++){let r=e()*6.28,i=300+Math.sqrt(e())*n*.42,a=t%4==0;s.push({p:Z(Math.cos(r)*i,a?170+e()*160:520+e()*380,Math.sin(r)*i),s:a?.8+e()*.6:1.6+e()*2.2,a:e()*6.28,v:1.5+e()*2.5})}let c=e=>{s.forEach((t,r)=>{let i=t.p.x+e*t.v;i=((i+n/2)%n+n)%n-n/2,ax.compose(sx.set(i,t.p.y,t.p.z),ox.setFromAxisAngle(o3,t.a),cx.setScalar(t.s)),o.setMatrixAt(r,ax)}),o.instanceMatrix.needsUpdate=!0};c(0),o.frustumCulled=!1,this.clouds.add(o);let l=0;this.movers.push(e=>{(e-l>.05||e<l)&&(l=e,c(e))});let u=ux(Q.clouds[r].geo,S3(),9,!1);for(let t=0;t<9;t++){let n=(t+i/3+e()*.25)/9*6.283,r=4300+e()*900,a=9+e()*9;ax.compose(Z(Math.cos(n)*r,60+e()*190,Math.sin(n)*r),ox.setFromAxisAngle(o3,-n+Math.PI/2+(e()-.5)),Z(a,a*(.9+e()*.5),a)),u.setMatrixAt(t,ax)}u.frustumCulled=!1,this.far.add(u)}),this.root.add(this.clouds,this.far)}harbour(e,t,n,r,i){let a=t.shore,o=(e,t)=>{let n=e=>Math.max(0,Math.min(a.n-1,Math.round(e)));return a.d[n((-t/a.half*.5+.5)*(a.n-1))*a.n+n((e/a.half*.5+.5)*(a.n-1))]},s=t.pads[1],c=null;for(let e=0;e<12;e++){let t=Math.PI+.5+e*.19;for(let e=30;e<a.half;e+=3){let n=s[0]+Math.cos(t)*e,r=s[2]+Math.sin(t)*e;if(o(n,r)>1){(!c||e<c[3])&&(c=[n,r,t,e]);break}}}if(!c)return;let[l,u,d]=c,f=lx(Q.village.dock.geo);f.position.set(l-Math.cos(d)*5,2,u-Math.sin(d)*5),f.rotation.y=-d+Math.PI/2,f.scale.set(1.2,1,1.4),r(f);let p=lx(Q.village.lighthouse.geo);p.position.set(l-Math.cos(d)*13+Math.sin(d)*20,1.2,u-Math.sin(d)*13-Math.cos(d)*20),p.scale.setScalar(1.2),e.add(p),this.solid(p);for(let e=0;e<3;e++){let t=lx(Q.village.boat.geo),i=Z(l+Math.cos(d)*(18+e*26)+Math.sin(d)*(e-1)*24,.2,u+Math.sin(d)*(18+e*26)-Math.cos(d)*(e-1)*24);t.position.copy(i),t.scale.setScalar(1.5),r(t);let a=e*2+n;this.movers.push(e=>{t.position.y=.15+Math.sin(e*1.3+a)*.3,t.rotation.set(Math.sin(e+a)*.05,a+Math.sin(e*.2+a)*.3,Math.sin(e*1.1+a)*.07)})}}makeBalloons(){let e=s3(21),t=[],n=[];for(let r of this.marks){if(r.isle.kind===`back`)continue;for(let n=0;n<2;n++){let n=e()*6.28,i=r.R+90+e()*120;t.push({p:this.clear(Z(r.pos.x+Math.cos(n)*i,Math.max(110,r.pos.y+40+e()*100),r.pos.z+Math.sin(n)*i),20),k:t.length%3})}let i=e()*6.28,a=r.R+40+e()*60,o=Z(r.pos.x+Math.cos(i)*a,r.pos.y+50+e()*30,r.pos.z+Math.sin(i)*a);for(let t=0;t<5;t++)n.push({p:this.clear(o.clone().add(Z((e()-.5)*44,(e()-.5)*22,(e()-.5)*44)),7),park:!1});if(r.id===`pop`)for(let e=0;e<34;e++){let t=e/34*6.283*2,i=175+e%3*38;n.push({p:this.clear(Z(r.pos.x+Math.cos(t)*i,r.pos.y+34+Math.sin(e*1.7)*26,r.pos.z+Math.sin(t)*i),7),park:!0})}}let r=[`paint1`,`gold`,`roof2`].map(e=>m_[e][1]);[`balloonA`,`balloonB`,`balloonC`].forEach((n,i)=>{let a=t.filter(e=>e.k===i);if(!a.length)return;let o=ux(Q.flying[n].geo,y1(),a.length);o.frustumCulled=!1,this.root.add(o),a.forEach((t,n)=>this.targets.push({kind:`balloon`,pos:t.p.clone(),base:t.p,r:11,hp:6,mesh:o,i:n,seed:e()*9,back:0,s:1.5,tint:r[i],park:!1}))});let i=ux(Q.flying.pop.geo,y1(),n.length),a=[`#ff7a30`,`#ffe27a`,`#ff8fae`,`#5fc8f0`,`#8adc6a`];i.frustumCulled=!1,n.forEach((t,n)=>{let r=a[n%a.length];i.setColorAt(n,a3(r)),this.targets.push({kind:`pop`,pos:t.p.clone(),base:t.p,r:4.8,hp:1,mesh:i,i:n,seed:e()*9,back:0,s:1.9,tint:r,park:t.park})}),this.root.add(i)}clear(e,t){e.y=Math.max(e.y,t+4);for(let n=0;n<24&&(this.touch(e,t)||this.inside(e));n++)e.y+=t*.8+6;return e}makeRings(){let e=this.spec.key===`main`,t=(e,t)=>e.forEach((n,r)=>{let i=e[r+1]??(t?e[0]:n.clone().multiplyScalar(2).sub(e[r-1])),a=e[r-1]??(t?e[e.length-1]:n.clone().multiplyScalar(2).sub(e[r+1])),o=i.clone().sub(a).normalize(),s=lx(t?Q.play.gate.geo:Q.flying.ring.geo);s.position.copy(n),s.lookAt(n.clone().add(o)),this.root.add(s),this.rings.push({pos:n,n:o,mesh:s,hit:0,race:t?r:-1})}),n=e?Z(0,330,0):Z(0,262,0);for(let r of this.marks){if(r.isle.kind!==(e?`cat`:`project`)&&r.isle.kind!==`contact`)continue;let i=this.portals.find(e=>e.to===r.id),a=i?i.pos.clone():r.pos.clone().setY(r.pos.y+74),o=a.distanceTo(n),s=250/o,c=1-(r.R+110)/o,l=Z(-(a.z-n.z),0,a.x-n.x).normalize(),u=e?4:5;t(Array.from({length:u},(e,t)=>{let r=s+(c-s)*t/(u-1);return this.clear(n.clone().lerp(a,r).addScaledVector(l,Math.sin(t*1.5)*34).add(Z(0,Math.sin(r*Math.PI)*-60+Math.sin(t*2.1)*16,0)),22)}),!1)}e&&t(i3.map(e=>this.clear(Z(...e),27)),!0)}makeShip(){let e=Q.war,t=lx(e.radar.geo);this.hull=lx(e.carrier.geo),t.position.copy(e.radar.pivot),this.ship.add(this.hull,t),this.spin.push({o:t,ax:`y`,v:1.4}),this.ship.visible=!1,this.root.add(this.ship)}static gullMat=null;air(){let t=this.spec.key===`main`;for(let e=0;e<(t?2:1);e++){let n=lx(Q.flying.airship.geo),r=(e?1500:760)*(t?1:.8),i=e?520:440;n.scale.setScalar(e?1.8:1.4),this.root.add(n),this.movers.push(t=>{let a=t*(e?-.01:.017)+e*2;n.position.set(Math.cos(a)*r,i+Math.sin(t*.3+e)*6,Math.sin(a)*r),n.rotation.y=-a+(e?0:Math.PI)})}let n=t?42:24,r=s3(6),i=ux(Q.flying.gull.geo,e.gullMat??=i1({name:`gull`,vert:`float fl = sin(uTime * 9. + float(gl_InstanceID) * 1.7) * .55; w.y += abs(position.x) * fl * 1.6;`}),n,!1),a=Array.from({length:n},(e,t)=>{let n=this.marks[(t/6|0)*2%this.marks.length];return{c:n.pos,R:n.R*.8+40+r()*60,y:n.pos.y+50+r()*40,a:r()*1.4+(t/6|0),v:.16+r()*.05}});i.frustumCulled=!1,this.root.add(i),this.movers.push(e=>{a.forEach((t,n)=>{let r=t.a+e*t.v;ax.compose(sx.set(t.c.x+Math.cos(r)*t.R,t.y+Math.sin(e*.7+n)*4,t.c.z+Math.sin(r)*t.R),ox.setFromAxisAngle(o3,-r+Math.PI),cx.setScalar(1.7)),i.setMatrixAt(n,ax)}),i.instanceMatrix.needsUpdate=!0})}next=-1;raceNext(e){this.next=e}update(e,t,n,r){n instanceof pu&&this.names(t,n,r),this.sky.position.copy(n.position),this.sea.position.set(n.position.x,0,n.position.z),this.far.position.set(n.position.x*.82,0,n.position.z*.82);for(let e of this.spin)e.o.rotation[e.ax]+=e.v*t;for(let n of this.movers)n(e,t);for(let e of this.lods){let t=e.c.distanceTo(n.position)-e.r<560;for(let n of e.lo)n.visible=!t;for(let n of e.hi)n.visible=t||e.lo.includes(n)}let i=new Set;for(let n of this.targets){let r=n.s;n.back>0&&(n.back-=t,r=n.back<=0?n.s:1e-4,n.back<=0&&(n.hp=n.kind===`balloon`?6:1)),n.pos.set(n.base.x+Math.sin(e*.23+n.seed)*5,n.base.y+Math.sin(e*.6+n.seed*2)*3,n.base.z+Math.cos(e*.19+n.seed)*5),ox.setFromAxisAngle(o3,n.seed+e*.05),ax.compose(n.pos,ox,sx.setScalar(r)),n.mesh.setMatrixAt(n.i,ax),i.add(n.mesh)}i.forEach(e=>e.instanceMatrix.needsUpdate=!0);for(let n of this.rings)if(n.hit>0&&(n.hit=Math.max(0,n.hit-t)),n.race>=0){let t=this.next<0?.62:n.race===this.next?1.35+Math.sin(e*7)*.06:n.race===this.next+1?.95:.5;n.mesh.scale.setScalar(t),n.mesh.visible=this.next<0||n.race>=this.next}else n.mesh.rotateZ(t*.5),n.mesh.scale.setScalar(1.25*(n.hit>5.4?1+(6-n.hit)*.9:n.hit>0?.001:1));this.duck.rotation.y=e*1.2,this.toys.update(t),this.monsters.update(e,t,r)}ray=new yo;raw=Z();cp={point:Z(),distance:0,faceIndex:0};ghost=!1;cast(e,t,n,r){let i=n,a=null;for(let n of this.solids){let o=n.c.x-e.x,s=n.c.y-e.y,c=n.c.z-e.z,l=o*t.x+s*t.y+c*t.z;if(l<-n.r||l-n.r>i||o*o+s*s+c*c-l*l>n.r*n.r||this.ghost&&n.portal||r?.(n))continue;this.ray.origin.copy(e).applyMatrix4(n.inv),this.ray.direction.copy(t).transformDirection(n.inv);let u=n.bvh.raycastFirst(this.ray,2,0,i/n.s);if(u&&u.distance*n.s<i){i=u.distance*n.s,this.raw.copy(u.face.normal).transformDirection(n.mesh.matrixWorld);let e=this.raw.dot(t)>0;a={d:i,n:this.raw.clone().multiplyScalar(e?-1:1),back:e,ground:n.ground,s:n}}}return a}ahead(e,t,n){return this.cast(e,t,n,e=>!!e.portal)}touch(e,t){let n=null;for(let r of this.solids){if(r.c.distanceToSquared(e)>(r.r+t)**2||this.ghost&&r.portal)continue;sx.copy(e).applyMatrix4(r.inv);let i=r.bvh.closestPointToPoint(sx,this.cp,0,t/r.s);if(!i||i.distance*r.s>=t)continue;let a=r.mesh.geometry,o=a.index,s=a.attributes.position,c=i.faceIndex*3,l=cx.fromBufferAttribute(s,o.getX(c)).clone(),u=Z().fromBufferAttribute(s,o.getX(c+1)).sub(l),d=Z().fromBufferAttribute(s,o.getX(c+2)).sub(l),f=u.cross(d).normalize(),p=sx.sub(i.point),m=p.length(),h=i.distance*r.s,g=r.ground&&p.dot(f)<-1e-4,_=(g||m<1e-5?f:p.divideScalar(m)).clone().transformDirection(r.mesh.matrixWorld),v=g?t+h:t-h;(!n||v>n.depth)&&(n={n:_,depth:v,ground:r.ground})}return n}inside(e){for(let t of this.solids){if(!t.ground||t.c.distanceToSquared(e)>t.r*t.r)continue;this.ray.origin.copy(e).applyMatrix4(t.inv),this.ray.direction.set(0,1,0).transformDirection(t.inv);let n=t.bvh.raycastFirst(this.ray,2);if(n&&n.face.normal.y>.02)return!0}return!1}get hidden(){return[this.clouds,this.far,this.sky,...new Set(this.targets.map(e=>e.mesh)),...this.rings.map(e=>e.mesh),...this.marks.map(e=>e.title),this.ship]}},fx=(e,t,n)=>Math.max(t,Math.min(n,e)),px=(e,t)=>1-Math.exp(-e*t),mx=(e,t,n)=>new lr(e,t,n,`YXZ`),hx=Z(0,1,0),gx=()=>Math.random()-.5,_x=[[-1.62,-.43,-.9],[1.62,-.43,-.9]],vx=Z(5.1,0,-.3),yx=Z(0,.05,3.7),bx=new class{view;worlds={};world;fl=new T6;hud;sound=new fb;state=`load`;mapOpen=!1;time=0;fps=60;score=0;combo=1;ducks=new Set;planeNo=1;full=!1;target=null;here=null;runway=null;aim=Z(0,0,-1);aimTo=null;auto=null;touch=null;duel;deep;day=Number(new URLSearchParams(location.search).get(`day`)??.2);hurry=0;show=null;game=null;best={};plane;parts={};skin=o1(p_[0]);puffs;shots;trails=[];flame=[];burn=0;air;shock;disc;bits=[];tunnel;camQ=new H;camD=17;camH=5;fov=60;shake=0;keys=new Set;look={x:0,y:0,t:9,moved:!1};firing=!1;cool=0;side=0;hurtT=0;flash=0;last=0;slow=0;frames=0;spray=0;calm=matchMedia(`(prefers-reduced-motion: reduce)`).matches;warp=null;deadT=0;portalT=0;comboT=0;closeT=0;skimT=0;leafT=0;volT=0;blend=0;blendP=Z();blendQ=new H;tap={};nearCat=``;scan=0;pins=0;smokeT=0;hot=[];constructor(e){this.view=new m8(e);try{this.best=JSON.parse(localStorage.getItem(`sky-best`)??`{}`);let e=JSON.parse(localStorage.getItem(`sky-found`)??`{}`);this.ducks=new Set(e.ducks),this.met=new Set(e.met),this.found=new Set(e.found)}catch{}}met=new Set;found=new Set;coat(){return this.ducks.size>=Object.keys(r3).length?`#ffbe1a`:p_[(this.planeNo-1)%p_.length]}paint(){this.skin=o1(this.coat());for(let e of Object.values(this.parts))e.material=this.skin}keep(){try{localStorage.setItem(`sky-found`,JSON.stringify({ducks:[...this.ducks],met:[...this.met],found:[...this.found]}))}catch{}}async load(){this.hud=new u8(this),await Promise.all([m3(e=>this.hud.progress(e)),...[`800 90px "Gabarito Variable"`,`700 30px "DM Sans"`,`500 30px "DM Sans"`].map(e=>document.fonts.load(e).catch(()=>{}))]),await new Promise(e=>setTimeout(e));let e=this.view.scene;this.puffs=new ab,this.shots=new ob,this.air=new ub,this.shock=new db,this.trails=[new lb(46,.2,`#ffffff`,.95),new lb(46,.2,`#ffffff`,.95)],this.skin=o1(this.coat());let{group:t,parts:n}=b1(Q.flyer,this.skin);this.plane=t,this.parts=n,e.add(t,this.puffs.mesh,this.shots.mesh,this.air.mesh,this.air.wind,this.shock.mesh,...this.trails.map(e=>e.mesh)),[[.56,6,1],[.3,3.4,0]].forEach(([e,n,r])=>{let i=new uc(e,n,12,1,!0);i.rotateX(Math.PI/2),i.translate(0,0,n/2);let a=new ds(i,i1({name:`flame`+r,side:2,uniforms:{uF:{value:a3(Y[r])}},head:`uniform vec3 uF;
`,frag:`gl_FragColor = vec4(uF * 1.4, 1.); return; vec3 c;`}));a.position.copy(yx),a.visible=!1,t.add(a),this.flame.push(a)});{let e=n.prop.geometry.boundingBox,r=Math.max(e.max.x,e.max.y),i=this.disc=new ds(new cc(r,32),i1({name:`disc`,transparent:!0,depthWrite:!1,side:2,frag:`float q = length(vL.xy) / ${r.toFixed(2)}; alpha = .10 + .30 * smoothstep(.84, .90, q); gl_FragColor = vec4(1., .96, .88, alpha); return; vec3 c;`}));i.position.copy(n.prop.position),i.position.z-=.05,t.add(i)}{let t=new lc(30,30,700,40,1,!0);t.rotateX(Math.PI/2),this.tunnel=new ds(t,i1({name:`tunnel`,side:1,uniforms:{uA:{value:a3(`#fff`)},uB:{value:a3(`#fff`)},uD:{value:a3(`#fff`)},uK:{value:0}},head:`uniform vec3 uA, uB, uD; uniform float uK;
`,frag:`
      float a = atan(vL.y, vL.x) / 6.28318, z = vL.z * .012; float n0 = texture(uNoise, vec2(a * 2., z * .5 - uTime * .9)).r, sw = fract(a * 5. + z * 1.6 - uTime * 1.5 + n0 * .7), st = step(.80, texture(uNoise, vec2(a * 9., z * .06 - uTime * .8)).a); vec3 c = mix(uD, uA, smoothstep(.42, .50, sw)); c = mix(c, uB, smoothstep(.74, .80, sw)); c = mix(c, vec3(1., .99, .94), st * .8); c = mix(c, vec3(1., .99, .94), smoothstep(-120., -330., vL.z)); gl_FragColor = vec4(c, .1); return;`})),this.tunnel.frustumCulled=!1,this.tunnel.visible=!1,e.add(this.tunnel)}this.duel=new n8(this),this.deep=new g6(this.view.mobile),e.add(this.deep.root),this.events(),this.use(`main`);let r=this.world.spec.start;this.fl.put(Z(...r.p),Z(...r.d)),this.camQ.copy(this.fl.base);let i=new URLSearchParams(location.search).get(`to`),a=!!i&&!!S4[i];this.state=a||new URLSearchParams(location.search).has(`play`)?`fly`:`home`,this.frame(.016),this.hud.ready(),this.bind(),this.hud.front(this.state===`home`),performance.mark(`ready`);let o=()=>this.sound.start();for(let e of[`pointerdown`,`keydown`])addEventListener(e,o,{once:!0});let s=(e=0)=>h3().then(()=>{this.full=!0}).catch(t=>{if(e>3)throw t;return new Promise(e=>setTimeout(e,1500)).then(()=>s(e+1))});s(),a&&this.jump(i),this.last=performance.now();let c=e=>{requestAnimationFrame(c);let t=this.mapOpen||!document.hasFocus();if(e-this.last<(t?30:11))return;let n=e-this.last;this.last=e,t||this.pace(n),this.mapOpen||this.frame(Math.min(.05,n/1e3))};requestAnimationFrame(c)}pace(e){if(this.fps+=(1e3/e-this.fps)*.05,document.hidden||e>250||(this.slow+=e,++this.frames<50))return;let t=this.slow/this.frames;this.frames=this.slow=0;let n=this.view;t>21&&n.scale>.5?(n.scale=Math.max(.5,n.scale*.86),n.size()):t<13.5&&n.scale<1&&this.time>20&&(n.scale=Math.min(1,n.scale*1.08),n.size())}use(e){this.world&&(this.duel.clear(),this.view.scene.remove(this.world.root)),x_(__[e]),t1(.2),X.uDeepAt.value.z=0;let t=this.world=this.worlds[e]??=new dx(r3[e]);if(this.view.scene.add(t.root),!t.map){t.update(0,0,this.view.cam,this.fl.pos),this.view.draw(this.fl.pos),t.map=this.snapshot(t,e===`main`?1300:900);for(let e of t.marks)e.found=this.found.has(e.id);t.duck.visible=!this.ducks.has(e)}t.cue=(e,t)=>{let n=t.distanceTo(this.fl.pos);n<330&&this.state===`fly`&&this.sound.life(e,1-n/400)},t.monsters.splash=(e,t)=>{e.distanceTo(this.fl.pos)<900&&this.splash(e.clone(),Math.min(5,t),t/4)},t.monsters.spout=e=>{if(e.distanceTo(this.fl.pos)<700)for(let t=0;t<16;t++)this.puffs.add(e,Z(gx()*9,26+Math.random()*16,gx()*9),1.2,3.6,1.5,b_.foam,0,.6,22)},this.target=this.here=this.runway=null,this.game=null,t.raceNext(-1),this.shots.list=[],this.show=null,this.trails.forEach(e=>e.clear()),this.hud.world(),t1(this.day)}worldOf(e){let t=b4.find(t=>t.id===e);return t?t.cat:`main`}jump(e){let t=this.worldOf(e),n=()=>{let t=this.world.marks.find(t=>t.id===e);if(!t)return;let n=t.strip,r=n?n.dir:Z(0,0,-1),i=(n?n.a.clone():t.pos.clone()).addScaledVector(r,-330-(n?0:t.R)).add(Z(0,74,0));this.world.clear(i,14),this.fl.put(i,t.pos.clone().setY(i.y).sub(i)),this.fl.noAuto=1.5,this.camQ.copy(this.fl.base),this.trails.forEach(e=>e.clear()),this.flash=1,this.target=t,this.look.x=this.look.y=0};t===this.world.spec.key?n():this.travel(t,n)}link(e,t){return t===`home`?_4:t===`contact`?`mailto:tanmay_g@design.iitr.ac.in`:t===`project`?_4+`work/`+e:``}bind(){let e=this.view.el,t=this.look;addEventListener(`mousemove`,n=>{this.state!==`fly`||this.mapOpen||this.touch||n.target!==e||Math.hypot(n.movementX,n.movementY)>220||(t.x=fx(t.x-n.movementX*.0034,-3.4,3.4),t.y=fx(t.y-n.movementY*.003,-1.15,.75),t.t=0,t.moved=!0)}),e.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`&&(e.preventDefault(),e.button===0&&(this.firing=!0))}),addEventListener(`pointerup`,()=>{this.firing=!1}),addEventListener(`contextmenu`,t=>{t.target===e&&t.preventDefault()}),addEventListener(`blur`,()=>{this.keys.clear(),this.firing=!1});let n=-1,r=0,i=0,a=0,o=0;e.addEventListener(`touchstart`,e=>{let t=e.changedTouches[0];n<0&&(n=t.identifier,r=a=t.clientX,i=t.clientY,performance.now()-o<300&&!this.show&&this.roll(r<innerWidth/2?-1:1),o=performance.now())},{passive:!0}),e.addEventListener(`touchmove`,e=>{for(let a of e.changedTouches)a.identifier===n&&(t.x=fx(t.x-(a.clientX-r)*.008,-3.4,3.4),t.y=fx(t.y-(a.clientY-i)*.006,-1.15,.75),r=a.clientX,i=a.clientY,t.t=0,t.moved=!0)},{passive:!0});for(let t of[`touchend`,`touchcancel`])e.addEventListener(t,e=>{for(let t of e.changedTouches)t.identifier===n&&(n=-1,this.show&&Math.abs(t.clientX-a)>45&&this.step(t.clientX<a?1:-1))});addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.code;if(/^(Arrow|Space|Tab)/.test(t)&&e.preventDefault(),e.repeat)return;if(this.state===`home`){(t===`Enter`||t===`Space`)&&this.start();return}if(t===`KeyM`)return this.hud.map(!this.mapOpen);if(t===`Escape`)return this.hud.map(!1);if(this.mapOpen)return;if(t===`KeyG`)return this.duel.toggle();if(t===`KeyN`){this.hurry=1;return}if(t===`KeyV`&&this.here?.boards.length)return this.show?this.hide():this.look0(this.here);this.keys.add(t);let n=t===`KeyA`||t===`ArrowLeft`?-1:+(t===`KeyD`||t===`ArrowRight`);if(n&&this.show)this.step(n);else if(n){let e=performance.now();e-(this.tap[n]??-1e4)<260?(this.roll(n),this.tap[n]=-1e4):this.tap[n]=e}t===`KeyF`&&this.fl.turnBack()&&this.sound.roll(),t===`KeyL`&&this.land(),t===`KeyR`&&this.reset(),t===`Enter`&&this.act()}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),e.addEventListener(`wheel`,e=>{e.preventDefault();let t=this.fl;this.state===`fly`&&t.mode===`air`&&(t.set=fx(t.set-e.deltaY*.05,30,112))},{passive:!1})}homeT=0;front(e,t){let n=this.fl,r=this.homeT+=e,i=innerWidth<innerHeight;n.hp=1,n.fuel=1,n.step(e,{x:.2,y:fx((352-n.pos.y)*.02,-.25,.25),gas:0,boost:!1,fire:!1},this.world);let a=i?60:44,o=.62+Math.sin(r*.11)*.42,s=i?23:21+Math.sin(r*.07)*3,c=Z(Math.sin(o)*s,1.4+Math.sin(r*.09+1)*2.6,-Math.cos(o)*s).applyAxisAngle(hx,n.yaw).add(n.pos),l=n.pos.clone().sub(c).normalize().clone().cross(hx).normalize(),u=Math.tan(a*Math.PI/360)*s,d=n.pos.clone().addScaledVector(l,i?0:-u*(innerWidth/innerHeight)*(innerHeight<520?.56:.4)).add(Z(0,i?-u*.46:u*.06,0)),f=r<.1?1:px(6,e);t.position.copy(c),t.quaternion.slerp(new H().setFromRotationMatrix(new G().lookAt(c,d,hx)),f),t.fov=a,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.camQ.copy(n.base),this.galF=a,this.view.speed=this.view.lines=0}start(e=!1){if(this.state===`home`){if(this.sound.start(),this.state=`fly`,this.blend=1,this.blendP.copy(this.view.cam.position),this.blendQ.copy(this.view.cam.quaternion),this.camD=17,this.fl.set=62,this.fl.noAuto=3,this.hud.front(!1),this.sound.ring(),this.touch){let e=screen.orientation;document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(()=>e.lock?.(`landscape`)).catch(()=>{})}e&&this.duel.start()}}home(){if(this.state!==`fly`||this.world.spec.key!==`main`)return;this.duel.end(),this.show&&this.hide(),this.fl.mode===`ground`&&this.fl.rescue(this.world,``,!0),this.homeT=0,this.look.x=this.look.y=0,this.game=null,this.world.raceNext(-1),this.hud.bar(null),this.hud.prompt(``),this.hud.edge(0);let e=this.world.spec.start;this.fl.put(Z(...e.p),Z(...e.d)),this.state=`home`,this.flash=.6,this.trails.forEach(e=>e.clear()),this.hud.front(!0)}pad(e){let t=navigator.getGamepads?.()?.find(e=>e&&e.connected&&e.axes.length>=4);if(!t)return;let n=e=>Math.abs(e)<.14?0:e,r=e=>!!t.buttons[e]?.pressed,i=(e,t)=>{r(e)&&!this.hot.includes(e)?(this.hot.push(e),t()):r(e)||(this.hot=this.hot.filter(t=>t!==e))};(n(t.axes[0])||n(t.axes[1]))&&(e.x=n(t.axes[0]),e.y=-n(t.axes[1]));let a=n(t.axes[2]),o=n(t.axes[3]);(a||o)&&(this.look.x=fx(this.look.x-a*.045,-3.4,3.4),this.look.y=fx(this.look.y-o*.03,-1.15,.75),this.look.t=0,this.look.moved=!0),e.boost||=r(0),e.fire||=r(2)||r(5),e.brake||=r(4),i(2,()=>{}),e.gas+=(t.buttons[7]?.value??0)-(t.buttons[6]?.value??0),i(3,()=>this.land()),i(1,()=>this.act()),i(10,()=>this.roll(e.x<0?-1:1)),i(11,()=>this.duel.toggle()),i(8,()=>this.hud.map(!this.mapOpen)),i(9,()=>this.reset())}input(){let e=this.keys,t=(...t)=>t.some(t=>e.has(t)),n={x:+t(`ArrowRight`,`KeyD`)-t(`ArrowLeft`,`KeyA`),y:+t(`ArrowUp`,`KeyW`)-t(`ArrowDown`,`KeyS`),gas:+t(`KeyE`)-t(`KeyQ`),boost:t(`Space`),fire:t(`KeyJ`)||this.firing,brake:t(`ShiftLeft`,`ShiftRight`,`KeyX`)};return this.touch&&(n.x=this.touch.x,n.y=this.touch.y,n.fire||=this.touch.fire,n.boost||=this.touch.boost,n.brake||=this.touch.brake),this.pad(n),this.show&&(n.x=n.y=0,n.fire=!1),this.auto&&Object.assign(n,this.auto),this.mapOpen||this.state!==`fly`&&this.state!==`warp`?{x:0,y:0,gas:0,boost:!1,fire:!1}:n}step(e){let t=this.show;if(!t)return;let n=t.m.boards.length;t.k=(t.k+e+n+1)%(n+1),t.touched=!0,t.t=0,this.sound.tick(),this.hud.board()}roll(e){this.state===`fly`&&this.fl.barrel(e)&&(this.sound.roll(),this.trick(`Barrel roll`,10))}reset(){this.state===`fly`&&this.fl.rescue(this.world,`Back in the open`)}strips(e){let t=null,n=e;for(let e of this.world.marks){let r=e.strip;if(!r)continue;let i=r.a.clone().add(r.b).multiplyScalar(.5).sub(this.fl.pos),a=i.length()-i.normalize().dot(this.fl.fwd)*120;a<n&&(n=a,t=e)}return t}land(e=this.strips(1100)){if(this.state!==`fly`||this.fl.mode!==`air`)return;let t=this.duel.deck();if(t&&t[0].distanceTo(this.fl.pos)<(e?700:1700)){this.fl.autoland(...t,this.world),this.look.moved=!1,this.sound.tick(!0);return}if(!e)return this.hud.say(`No island close`,`Fly nearer to one with a name.`,2.4);let n=e.strip,r=this.fl,i=n.one||r.fwd.dot(n.dir)>=0;r.autoland(i?n.a:n.b,i?n.dir.clone():n.dir.clone().negate(),i?n.stopAB:n.stopBA,this.world),this.look.moved=!1,this.sound.tick(!0)}act(){let e=this.here,t=this.fl;this.state===`fly`&&e&&t.mode===`ground`&&(e.id===`race`||e.id===`pop`?(this.begin(e.id),t.launch(this.world)):this.link(e.id,e.isle.kind)&&document.querySelector(`.bar .act`)?.click())}look0(e){this.show={m:e,k:0,t:0,touched:!1},this.galF=this.view.cam.fov,this.look.x=this.look.y=0,this.hud.bar(e)}opened=null;brakeT=0;saw(e){this.met.has(e)||(this.met.add(e),this.keep(),this.sound.whale(),this.hud.say(e,e===`Big mouth`?`It hunts planes that skim the open sea.`:`It swims far below you.`,3))}travel(e,t){if(this.state!==`fly`||this.warp)return;this.state=`warp`,this.warp={t:0,to:e,from:this.world.spec.key,then:t,built:!1,x:0,y:0,vx:0,vy:0},this.show=null,this.sound.portal(),this.flash=.8,this.hud.bar(null),this.hud.prompt(``);let n=this.tunnel.material.uniforms,r=__[e===`main`?this.world.spec.key:e];n.uA.value.set(r.tint),n.uB.value.set(r.tint2),n.uD.value.set(r.top)}through(e,t){let n=this.warp,r=this.fl,i=this.input();n.t+=e,n.vx+=(i.x*30-n.vx)*px(5,e),n.vy+=(i.y*24-n.vy)*px(5,e),n.x+=n.vx*e,n.y+=n.vy*e;let a=Math.hypot(n.x,n.y);if(a>17&&(n.x*=17/a,n.y*=17/a),this.world.root.visible=!1,this.tunnel.visible=!0,r.mode=`air`,r.base.identity(),r.fwd.set(0,0,-1),r.up.set(0,1,0),r.right.set(1,0,0),r.vel.set(n.vx,n.vy,-190),r.turn=n.vx*.03,r.pull=n.vy*.03,r.boosting=!1,r.quat.setFromEuler(mx(n.vy*.012,-n.vx*.008,-n.vx*.026)),this.tunnel.position.copy(r.pos).add(Z(-n.x,-n.y,0)),this.tunnel.rotation.z=n.t*.5,t.quaternion.setFromEuler(mx(-.07,0,-n.vx*.004)),t.position.copy(r.pos).add(Z(-n.x*.35,4.6-n.y*.35,17)),t.fov=76+(innerWidth<innerHeight?12:0),t.updateProjectionMatrix(),this.view.lines=.4,this.view.speed=.6,!n.built&&n.t>.25&&(this.full||n.to===`main`)&&(n.built=!0,n.t=Math.min(n.t,.9),this.world.root.visible=!0,this.use(n.to),this.last=performance.now()),n.built&&n.t>1.5){this.tunnel.visible=!1,this.world.root.visible=!0,this.warp=null,this.state=`fly`,this.flash=.7,this.portalT=2.5;let e=this.world.portals.find(e=>e.to===(n.to===`main`?n.from:`main`));if(e){let t=e.n.clone().cross(hx).normalize(),i=e.n.clone().addScaledVector(t,n.vx*.01).add(Z(0,n.vy*.01,0));r.put(e.pos.clone().addScaledVector(e.n,9).addScaledVector(t,n.x*.7).add(Z(0,n.y*.7,0)),i,Math.max(62,r.set)),this.camQ.copy(r.base),this.camD=17}this.trails.forEach(e=>e.clear()),n.then?n.then():this.hud.say(n.to===`main`?`Main Map`:S4[n.to].title,n.to===`main`?`Pick another island.`:`Fly to a project and slow down to land.`,2.6)}}frame(e){this.time+=e;let t=this.time,n=this.fl,r=this.view,i=r.cam;X.uTime.value=t,X.uWho.value.copy(n.pos),X.uFace.value.copy(n.fwd),this.look.t+=e,this.hurry>0&&(this.hurry-=e/3),this.day=(this.day+e/540+(this.hurry>0?e/6:0))%1,t1(this.day),this.state===`warp`?this.through(e,i):this.state===`broken`?this.broken(e,i):this.state===`home`?this.front(e,i):this.fly(e,i);let a=this.world;this.pose(e,t),a.quiet=!!this.show||this.state!==`fly`,a.update(t,e,i,n.pos),this.state!==`warp`&&(this.duel.update(e),this.deep.update(t,e,this)),this.deep.root.visible=this.state!==`warp`,this.debris(e),this.puffs.update(e),this.shots.draw(),this.shock.update(e);let o=fx((n.speed-62)/110,0,1);this.air.update(n.vel,n.mode===`ground`?0:o),this.air.mesh.visible=this.air.wind.visible=this.state!==`warp`,this.tips(i.position,e),r.hurt=Math.max(this.hurtT,n.hp<.25&&this.state===`fly`?.18+.1*Math.sin(t*5):0),this.hurtT=Math.max(0,this.hurtT-e*1.6),this.flash=Math.max(0,this.flash-e*1.9),r.flash=this.flash,r.range=this.show?175:n.mode===`ground`?130:170+fx((n.pos.y-100)*.1,0,50),r.draw(this.show?this.show.m.strip.look.clone().lerp(n.pos,.6):n.pos,this.state!==`warp`),this.hud.frame(e)}fly(e,t){let n=this.fl,r=this.world,i=this.input(),a=n.boosting,o=n.empty;if(this.portalT-=e,this.gates(e),this.state!==`fly`)return this.through(e,t);if(n.step(e,i,r),n.boosting&&!a&&(this.sound.boost(),this.shock.add(n.pos.clone().addScaledVector(n.fwd,-4),n.fwd,13,Y[0]),this.shake=Math.max(this.shake,.4)),n.empty&&!o&&this.sound.empty(),this.state===`fly`){if(this.show&&(n.mode!==`ground`||this.keys.has(`KeyW`)||this.keys.has(`KeyS`)||Math.abs(this.touch?.y??0)>.7)&&this.hide(),this.brakeT=i.brake?this.brakeT+e:0,this.camera(e,t,i),this.guns(e,i,t),this.meet(e),this.places(e),this.border(e),this.water(e),this.wear(e),this.play(e),this.sound.engine(n.mode===`ground`?14+Math.abs(n.speed)*.8+Math.max(0,i.gas)*24:n.speed*(n.hp<.25?.8+Math.random()*.12:1),n.boosting,n.g),n.boosting){let e=yx.clone().applyQuaternion(n.quat).add(n.pos);this.puffs.add(e,n.vel.clone().multiplyScalar(.62).add(Z(gx()*15,gx()*15,gx()*15)),.42,.16,.34,Y[Math.random()<.5?0:1],1,2)}n.mode===`ground`&&Math.abs(n.speed)>12&&Math.random()<e*Math.abs(n.speed)*.5&&this.puffs.add(n.pos.clone().add(Z(gx()*3,-v6+.3,gx()*3)).addScaledVector(n.fwd,-1),Z(gx()*4,2+Math.random()*3,gx()*4),.4,1.6,.7,b_.path,0,1.4,2)}}camera(e,t,n){let r=this.fl,i=this.look,a=r.mode===`ground`,o=fx((r.speed-96)/72,0,1),s=a&&r.still>.3,c=this.world;if(i.t>(s?4:1.4)&&(i.x-=i.x*px(2.4,e),i.y-=i.y*px(2.4,e)),this.show)return this.gallery(e,t);let l=fx(r.bank,-1.2,1.2),u=r.base.clone().multiply(new H().setFromEuler(mx(a?0:r.pull*.07,a?0:-r.turn*.11,a?0:l*.24)));this.camQ.slerp(u,px(r.flip>0||r.up.y<0?4.4:r.mode===`hop`||r.mode===`auto`?3.2:5-r.brake*2.6,e));let d=this.camQ.clone().multiply(new H().setFromEuler(mx(0,i.x,0))).multiply(new H().setFromEuler(mx(i.y,0,0))),f=+(!a&&r.speed<50),p=s?26:a?17:17.5+5.5*o+r.kick*4+f*2+r.brake*5+(r.mode===`auto`?4:0);this.camD+=(p-this.camD)*px(s?1.6:4,e),this.camH+=((s?6.5:a?4.6:5.6+o*.5)-this.camH)*px(3,e);let m=this.calm?64:(a?58:62)+26*o+r.kick*7-f*3;this.fov+=(m-this.fov)*px(5,e);let h=Z(0,this.camH,this.camD).applyQuaternion(d),g=h.length(),_=c.cast(r.pos,h.clone().divideScalar(g),g+1.6,e=>!!e.portal),v=_?Math.max(.4,(_.d-1.6)/g):1;this.squeeze+=(v-this.squeeze)*px(v<this.squeeze?16:2.5,e),h.multiplyScalar(Math.min(this.squeeze,_?Math.max(.25,(_.d-.8)/g):1)),t.position.copy(r.pos).add(h),t.position.y<2.2&&(t.position.y=2.2),this.shake=Math.max(0,this.shake-e*1.7);let y=this.calm?0:this.shake*this.shake*.036+o*.0016+(r.boosting?.002:0),b=this.time*34;t.quaternion.copy(d),t.rotateX(-.1+Math.sin(b*1.13)*y),t.rotateY(Math.sin(b*.97+2)*y),t.rotateZ(Math.sin(b*.81+4)*y*1.4);let x=this.fov+(innerWidth<innerHeight?12:0);if(this.blend>0){this.blend=Math.max(0,this.blend-e/1.1);let n=this.blend*this.blend*(3-2*this.blend);t.position.lerp(this.blendP,n),t.quaternion.slerp(this.blendQ,n),x+=(this.galF-x)*n}t.fov=x,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.view.speed=this.calm?0:o*.8+r.kick*.5;let S=this.calm||a?0:fx((r.speed-116)/48,0,1)*.8+r.kick*.3;this.view.lines+=(S-this.view.lines)*px(7,e)}squeeze=1;galF=50;gallery(e,t){let n=this.show,r=n.m.strip,i=innerWidth/innerHeight,a=i<1,o=n.k?n.m.boards[n.k-1]:null,s=o?a?56:46:a?74:60,c=Math.tan(s*Math.PI/360),l=Z(),u=Z();if(n.t+=e,!n.touched&&!n.k&&n.t>2.6&&(n.k=1,n.t=0,this.hud.board()),o){let e=innerHeight<520,t=Math.max(o.h/(e?.74:.7)/(2*c),o.w/(a?.95:.82)/(2*c*i)),r=2*c*t*(a?.02:e?.045:.028);u.copy(o.p).add(Z(0,-r,0)),l.copy(o.p).addScaledVector(o.n,t).add(Z(0,-r,0)),l.y<n.m.pos.y+5&&(l.y=n.m.pos.y+5)}else l.copy(r.stopAB).addScaledVector(r.dir,a?-128:-90*Math.max(1,1.7/i)).add(Z(0,a?46:33,0)),u.copy(r.look).lerp(r.stopAB,.45).add(Z(0,a?12:17,0));let d=new H().setFromRotationMatrix(new G().lookAt(l,u,hx)).multiply(new H().setFromEuler(mx(this.look.y*.35,this.look.x*.35,0))),f=px(n.t<.8?1.4+n.t*2.6:3.5,e);t.position.lerp(l,f),t.quaternion.slerp(d,f),this.galF+=(s-this.galF)*f,t.fov=this.galF,t.updateProjectionMatrix(),t.updateMatrixWorld(),this.camQ.copy(this.fl.base),this.view.speed=this.view.lines=0}hide(){let e=this.show?.m??null;this.show=null,this.blend=1,this.blendP.copy(this.view.cam.position),this.blendQ.copy(this.view.cam.quaternion),this.camQ.copy(this.fl.base),this.camD=17,this.look.x=this.look.y=0,this.hud.bar(this.fl.mode===`ground`?e:null)}gates(e){let t=this.fl,n=this.world;n.ghost=!1;for(let r of n.portals){let i=t.pos.clone().sub(r.pos),a=i.dot(r.n),o=i.addScaledVector(r.n,-a).length();if(Math.abs(a)<60&&o<r.r+2&&(n.ghost=!0),this.portalT<=0&&Math.abs(a)<3+Math.abs(t.speed)*e&&o<r.r+1)return this.travel(r.to)}}events(){let e=this.fl;e.on={crash:(e,t,n)=>this.crash(e,t,n),loop:()=>{this.trick(`Loop`,60),this.sound.roll()},rescue:e=>{this.trails.forEach(e=>e.clear()),this.look.x=this.look.y=0,e&&this.state===`fly`&&this.hud.say(e,``,1.6)},land:t=>{this.sound.land(),this.shake=Math.max(this.shake,Math.min(.8,t*.02));for(let t=0;t<14;t++)this.puffs.add(e.pos.clone().add(Z(gx()*6,-v6+.4,gx()*6)),Z(gx()*14,3+Math.random()*4,gx()*14),.6,2.4,.8,b_.path,0,2,2);this.trails.forEach(e=>e.clear()),t<9&&t!==6&&this.trick(`Smooth landing`,80),this.combo=1},lift:()=>{this.here=this.opened=null,this.show&&this.hide(),this.hud.bar(null),this.sound.roll(),!this.found.has(`all`)&&b4.every(e=>this.found.has(e.id))&&(this.found.add(`all`),this.keep(),this.sound.win(),this.hud.say(`All ${b4.length} projects seen`,`Contact is on the map.`,5))},stop:()=>{this.places(1)}}}crash(e,t,n){let r=this.fl;if(this.state!==`fly`)return;if(e===`scrape`){Math.random()<.5&&(this.puffs.burst(n,3,22,.18,.1,.4,[Y[0],Y[1]],1,1,20,t.clone().multiplyScalar(8)),this.shake=Math.max(this.shake,.4));return}let i=e===`hard`;i?this.sound.crash():this.sound.dent(),this.shake=i?1.3:.8,this.hurtT=i?.7:.3,this.combo=1,this.closeT=0,this.shock.add(n,t,i?18:11,`#ffffff`),this.puffs.burst(n,i?14:7,i?30:22,.5,i?2.2:1.5,.8,[b_.cloud[0],b_.rock[0],`#6a6070`],0,2.4,4,t.clone().multiplyScalar(14)),this.puffs.burst(n,i?16:8,40,.3,.5,1,[p_[(this.planeNo-1)%p_.length],`#fbeed6`,`#9198a4`],2,1,26,t.clone().multiplyScalar(16)),this.puffs.burst(n,8,44,.22,.1,.4,[Y[0],`#ffffff`],1,1,16),r.hp<=0&&this.smash(t)}hit(e,t){let n=this.fl;this.state===`fly`&&(n.hp-=e,this.hurtT=Math.max(this.hurtT,Math.min(1,.35+e*4)),this.shake=Math.max(this.shake,.5+Math.min(.8,e*5)),this.sound.dent(),n.wobble=Math.min(.8,.2+e*4),this.puffs.burst(t,8,24,.6,2.6,.7,[Y[1],Y[0],`#4a4452`]),n.hp<=0&&this.smash(hx))}smash(e){let t=this.fl;this.state=`broken`,this.deadT=0,t.hp=0,t.mode=`gone`,this.sound.bits(),this.flash=.4,this.show=null,this.hud.bar(null),this.hud.prompt(``),this.game=null,this.world.raceNext(-1),this.puffs.burst(t.pos,26,44,.9,3,1.1,[Y[1],Y[0],`#3a3444`,`#5a5264`]),this.puffs.burst(t.pos,26,52,.4,.7,1.6,[p_[(this.planeNo-1)%p_.length],`#ffffff`,`#9198a4`],2,1,24),this.shock.add(t.pos,e,46,Y[0]),this.shock.add(t.pos,t.fwd,34,`#ffffff`),this.plane.updateMatrixWorld(!0);for(let n of Object.values(this.parts)){let r=new ds(n.geometry,this.skin);r.layers.enable(1),n.getWorldPosition(r.position),n.getWorldQuaternion(r.quaternion),this.view.scene.add(r);let i=Z(gx(),Math.random()*.8+.2,gx()).normalize();this.bits.push({o:r,v:t.vel.clone().multiplyScalar(.12).addScaledVector(e,14).addScaledVector(i,n.name===`body`?9:30),w:Z(gx()*9,gx()*9,gx()*9),t:0})}this.hud.say(`Plane down`,`A new one is on its way.`,2.2)}debris(e){this.bits=this.bits.filter(t=>{t.t+=e,t.v.y-=24*e,t.v.multiplyScalar(1-.25*e);let n=t.v.length()*e,r=t.v.clone().normalize(),i=this.state===`warp`?null:this.world.cast(t.o.position,r,n+.8);if(i){let e=t.v.dot(i.n);e<0&&t.v.addScaledVector(i.n,-e*1.4).multiplyScalar(.65),t.w.multiplyScalar(.7)}else t.o.position.addScaledVector(t.v,e);return t.o.position.y<.3&&(t.v.y<-4&&this.splash(t.o.position.clone(),2),t.v.multiplyScalar(.5),t.v.y=2,t.o.position.y=.3),t.o.rotateOnAxis(t.w.clone().normalize(),t.w.length()*e),t.t<2.2&&Math.random()<.35&&this.puffs.add(t.o.position,Z(gx()*3,4,gx()*3),.5,2,.8,Math.random()<.3?Y[1]:`#4a4452`,0,1,-3),t.t>5&&(t.o.scale.multiplyScalar(1-e*5),t.t>5.6)?(t.o.removeFromParent(),!1):!0})}broken(e,t){let n=this.fl,r=this.deadT;this.deadT+=e,this.plane.visible=!1,n.vel.multiplyScalar(1-3*e),n.speed*=1-2*e;let i=this.camQ.clone().multiply(new H().setFromEuler(mx(-.12,this.deadT*.22,0))),a=Z(0,6,26).applyQuaternion(i),o=this.world.cast(n.pos,a.clone().normalize(),28);o&&a.multiplyScalar(Math.max(.3,o.d/28)),t.position.lerp(n.pos.clone().add(a),px(2,e)),t.position.y<3&&(t.position.y=3);let s=new G().lookAt(t.position,n.pos,hx);t.quaternion.slerp(new H().setFromRotationMatrix(s),px(5,e)),this.view.lines*=1-5*e,this.view.speed*=1-5*e,this.shake=Math.max(0,this.shake-e),this.border(e),r<2.1&&this.deadT>=2.1&&(this.planeNo++,n.hp=1,n.fuel=1,this.paint(),this.plane.visible=!0,this.state=`fly`,n.rescue(this.world,``,!0),this.camQ.copy(n.base),this.trails.forEach(e=>e.clear()),this.sound.ring(),this.puffs.burst(n.pos,18,22,1.4,5,.8,[`#ffffff`,b_.cloud[0]]),this.hud.say(`Plane ${this.planeNo}`,this.duel.on?`The fight goes on.`:`Fresh from the hangar.`,2))}wear(e){let t=this.fl,n=t.hp;if(t.mode===`ground`&&t.still>.4&&(this.here||this.duel.aboard)&&n<1){let r=Math.ceil(n*8);t.hp=Math.min(1,n+e*.3),Math.ceil(t.hp*8)!==r&&this.sound.tick(),Math.random()<e*14&&this.puffs.add(t.pos.clone().add(Z(gx()*8,gx()*2,gx()*4)),Z(0,6,0),.3,.1,.7,Math.random()<.5?`#ffffff`:Y[0],1,1,-4),t.hp>=1&&(this.sound.win(),this.hud.say(`Repaired`,``,1.6))}if(this.smokeT-=e,n<.62&&this.smokeT<=0){let e=n<.25;this.smokeT=e?.03:n<.42?.08:.15;let r=Z(gx()*.8,.5,-1.7).applyQuaternion(t.quat).add(t.pos);this.puffs.add(r,t.vel.clone().multiplyScalar(.52).add(Z(gx()*6,e?15:11,gx()*6)),e?.4:.28,e?2.5:1.5,e?1.4:1,e?Math.random()<.22?Y[1]:Math.random()<.5?`#2c2630`:`#463f4c`:n<.42?`#8a8490`:`#d8d4da`,0,1.1,-5),e&&Math.random()<.25&&this.puffs.add(r,t.vel.clone().multiplyScalar(.7).add(Z(gx()*26,gx()*26,gx()*26)),.2,.08,.4,Y[0],1,1,14)}}guns(e,t,n){let r=this.fl,i=this.world,a=r.fwd.clone(),o=Z(0,.1,-1).applyQuaternion(n.quaternion).normalize(),s=a.angleTo(o);this.look.t<1.5&&s<1.1&&a.lerp(o,s>.5?.5/s:1).normalize();let c=.14,l=null;for(let e of i.targets){if(e.back>0)continue;let t=e.pos.clone().sub(r.pos),n=t.length();if(n>720)continue;let i=t.divideScalar(n).angleTo(a)-e.r/n*.6;i<c&&(c=i,l=e)}this.aimTo=l;let u=l?l.pos.clone().sub(r.pos).normalize():Z(),d=null;for(let e of this.duel.prey){let t=e.pos.clone().sub(r.pos),n=t.length();if(n>820)continue;t.addScaledVector(e.vel,n/720).addScaledVector(r.vel,-n/720).normalize();let i=t.angleTo(a)-e.r/n-.03;i<Math.min(c,.15)&&(c=i,d=e,u.copy(t))}if(d&&(this.aimTo=d),this.aimTo&&a.lerp(u,.88).normalize(),this.aim.lerp(a,px(18,e)).normalize(),this.cool-=e,t.fire&&this.cool<=0){this.cool=.072,this.side=1-this.side;let e=Z(..._x[this.side]).applyQuaternion(r.quat).add(r.pos),t=r.pos.clone().addScaledVector(this.aim,420).sub(e).normalize();t.x+=gx()*.006,t.y+=gx()*.006,this.shots.fire(e,t.multiplyScalar(720).add(r.vel)),this.puffs.add(e,r.vel.clone().multiplyScalar(.96),.5,.12,.06,Y[0],1,0),this.sound.gun(),this.shake=Math.max(this.shake,.16)}let f=Z(),p=Z();this.shots.list=this.shots.list.filter(t=>{if(t.life-=e,t.life<=0)return!1;f.copy(t.p),p.copy(t.v).multiplyScalar(e);let n=p.length();if(p.divideScalar(n),t.p.addScaledVector(p,n),t.foe){let e=r.pos.clone().sub(f),a=fx(e.dot(p),0,n);return e.addScaledVector(p,-a).length()<5&&r.spin<=0?(this.hit(t.d,r.pos),!1):!i.cast(f,p,n)}for(let e of this.duel.prey){let t=Z().copy(e.pos).sub(f),r=fx(t.dot(p),0,n);if(t.addScaledVector(p,-r).lengthSq()<e.r*e.r)return e.hurt(f.clone().addScaledVector(p,r)),!1}if(this.duel.armour(f,t.p))return this.puffs.burst(f,4,18,.4,.9,.3,Y,1),this.sound.hit(),!1;for(let e of i.targets){if(e.back>0)continue;let t=Z().copy(e.pos).sub(f),r=fx(t.dot(p),0,n);if(t.addScaledVector(p,-r).lengthSq()<e.r*e.r)return this.strike(e,f.clone().addScaledVector(p,r)),!1}if(i.toys.shot(f,p,n))return this.sound.wood(),this.hud.hit(),!1;if(i.ship.visible){let e=i.ship.position.clone().setY(40).sub(f),r=fx(e.dot(p),0,n);if(e.addScaledVector(p,-r).length()<85)return this.puffs.burst(t.p,4,18,.4,1.4,.4,Y,1),this.sound.hit(),this.hud.hit(),!1}let a=i.cast(f,p,n);if(a){let e=f.clone().addScaledVector(p,a.d);return this.puffs.burst(e,3,12,.3,1.5,.5,[b_.rock[0],b_.cloud[0]],0,2.5,6,a.n.multiplyScalar(9)),a.s.mesh===i.big&&(this.sound.quack(),this.trick(`Quack`,5)),!1}return t.p.y<0?(this.splash(f.addScaledVector(p,f.y/Math.max(.01,-p.y)),1),!1):!0})}strike(e,t){if(this.hud.hit(),this.sound.hit(),--e.hp>0){this.puffs.burst(t,3,14,.3,.9,.3,[Y[0],`#ffffff`],1);return}e.back=this.game?.kind===`pop`&&e.park?7:26,this.sound.pop();let n=e.kind===`balloon`,r=[e.tint,`#ffffff`,Y[0],u_.hot];this.puffs.burst(e.pos,n?34:14,n?44:26,n?.9:.5,n?1.4:.8,n?2:1.3,r,2,1.6,9),this.puffs.burst(e.pos,n?14:5,n?26:14,1.5,n?7:3,.7,[b_.cloud[0],Y[1]],0,3),this.shock.add(e.pos,this.fl.fwd,n?34:14,Y[0]),n&&(this.sound.boom(),e.pos.distanceTo(this.fl.pos)<90&&(this.shake=Math.max(this.shake,.8))),this.fl.give(n?.3:.12),e.park&&!this.game&&this.begin(`pop`),this.game?.kind===`pop`&&this.game.n++,this.trick(n?`Boom`:`Pop`,n?100:20)}splash(e,t,n=0){e.y=.4,this.puffs.burst(e,Math.min(26,4*t),7*t,.4*t,1.5*t,.7+n*.3,[b_.foam,b_.sea[0]],0,1.5,16,Z(0,13*Math.sqrt(t),0))}trick(e,t){this.combo=this.comboT>0?Math.min(8,this.combo+1):1,this.comboT=3.4,this.score+=t*this.combo,this.hud.trick(e,t,this.combo)}begin(e){this.game={kind:e,t:0,i:0,n:0},this.world.raceNext(e===`race`?0:-1),this.sound.win(),this.hud.bar(null),this.hud.say(S4[e].title,e===`race`?`Fly through the big rings in order.`:`Pop as many as you can.`,2.4)}finish(){let e=this.game,t=e.kind,n=t===`race`?e.t:e.n,r=this.best[t],i=r===void 0||(t===`race`?n<r:n>r);if(i){this.best[t]=n;try{localStorage.setItem(`sky-best`,JSON.stringify(this.best))}catch{}}let a=e=>t===`race`?e.toFixed(1)+` s`:e+` popped`;this.hud.say(a(n),i?`New best`:`Best `+a(r),4),this.sound.win(),this.game=null,this.world.raceNext(-1),this.fl.give(1)}meet(e){let t=this.fl,n=this.world;for(let e of n.targets)e.back<=0&&e.pos.distanceToSquared(t.pos)<(e.r+3)**2&&(e.hp=1,this.strike(e,e.pos),this.shake=Math.max(this.shake,.5));for(let r of n.rings){if(r.hit>0||r.race>=0&&this.game?.kind===`race`&&r.race!==this.game.i)continue;let i=t.pos.clone().sub(r.pos),a=i.dot(r.n),o=r.race>=0?this.game?23:12:15;Math.abs(a)<Math.max(4,t.speed*e)&&i.addScaledVector(r.n,-a).length()<o&&(r.hit=r.race>=0?.5:6,r.race===0&&!this.game&&this.begin(`race`),t.kick=1,t.speed=Math.min(205,t.speed+26),t.give(.35),t.hp=Math.min(1,t.hp+.04),this.sound.ring(),this.shock.add(r.pos,r.n,30,Y[0]),this.puffs.burst(r.pos,14,26,.5,.9,.8,[Y[0],`#ffffff`],1,1.4,4,t.vel.clone().multiplyScalar(.4)),this.trick(`Ring`,25),r.race>=0&&this.game?.kind===`race`&&(this.game.i=r.race+1,n.raceNext(this.game.i),this.game.i>=n.rings.filter(e=>e.race>=0).length&&this.finish()))}let r=n.duck;if(r.visible&&r.position.distanceTo(t.pos)<12){r.visible=!1,this.ducks.add(n.spec.key),this.keep(),this.sound.quack(),this.sound.win(),this.puffs.burst(r.position,22,24,.6,1,1.6,[`#ffcb52`,`#ff8433`,`#ffffff`],2,1.4,9),this.trick(`Lucky duck`,250);let e=this.ducks.size,i=Object.keys(r3).length;e>=i&&(this.paint(),this.flash=.6,this.shock.add(t.pos,t.fwd,40,Y[0]),this.puffs.burst(t.pos,40,40,.6,1.1,2,[`#ffbe1a`,`#fff2b8`,`#ff8433`],2,1.4,9)),this.hud.say(e>=i?`Gold plane`:`Duck ${e} of ${i}`,e>=i?`You found all eight ducks.`:`One is hidden in every world.`,e>=i?5:3)}for(let e of n.monsters.list)e.boop<=0&&t.pos.distanceTo(e.pos)<e.r&&t.mode===`air`&&(e.boop=5,this.trick(e.name,150),this.met.has(e.name)||(this.met.add(e.name),this.keep(),this.hud.say(e.name,`Sea creature ${n.friends(this.met)} of 4.`,2.6)),e.kind===`whale`?this.sound.whale():this.sound.quack(),this.splash(e.pos.clone(),5,2),t.pos.y+=1,this.puffs.burst(e.pos.clone().add(Z(0,14,0)),9,12,.7,1.1,1.3,[`#ff8fb0`,`#ff5a86`,`#ffffff`],2,1,-8));let i=n.toys.push(t.pos,t.right,t.vel,e);if(i.length){this.sound.wood(),this.shake=Math.max(this.shake,.25);for(let e of i)e.k===`pin`&&this.pins++;n.toys.list.filter(e=>e.k===`pin`&&e.down&&e.t<3&&e.p0.distanceTo(t.pos)<80).length===10&&this.pins>=3?(this.pins=0,this.sound.win(),this.trick(`Strike`,300)):i.length>1&&this.trick(`Crash bang`,15)}}play(e){let t=this.fl,n=this.world,r=t.mode===`air`;this.comboT-=e,this.comboT<=0&&(this.combo=1);let i=this.game;if(i&&(i.t+=e,i.kind===`pop`&&i.t>40?this.finish():i.kind===`race`&&(i.t>150||n.rings.find(e=>e.race===i.i).pos.distanceTo(t.pos)>1300)&&(this.game=null,n.raceNext(-1),this.hud.say(`Race over`,`Fly through the first ring to try again.`,2.6))),(this.scan-=e)<0&&(this.scan=.1,r&&t.noAuto<=0&&t.speed>84&&t.bumpT<=0&&n.touch(t.pos,11)?this.closeT+=.1:this.closeT>0&&(this.closeT>.15&&t.bumpT<=0&&r&&(this.trick(`Close call`,40+Math.round(this.closeT*10)*10),t.give(.18),this.sound.roll()),this.closeT=0),t.bumpT>0&&(this.closeT=0)),r&&t.pos.y<8.5&&t.speed>60?(this.skimT+=e,t.give(e*.12)):(this.skimT>1.2&&this.trick(`Skimming`,Math.min(150,Math.round(this.skimT*3)*10)),this.skimT=0),(this.leafT-=e)<0){let e=n.trunks.get(`${Math.floor(t.pos.x/32)},${Math.floor(t.pos.z/32)}`);if(e)for(let[n,r,i,a,o]of e){let e=t.pos.y-r,s=Math.hypot(t.pos.x-n,t.pos.z-i);if(e>-1&&e<12*a&&s<2.4+2.6*a){this.leafT=.12,this.puffs.burst(t.pos,9,18,.4,.7,1.3,[o,o,`#ffffff`],2,1.6,7,t.vel.clone().multiplyScalar(.35)),this.shake=Math.max(this.shake,.3),t.mode===`ground`&&s<1.2+a&&Math.abs(t.speed)>4&&(t.speed*=.4,this.sound.dent());break}}}let a=n.crater;a&&(a.p.distanceTo(t.pos)<1100&&Math.random()<e*24&&this.puffs.add(a.p.clone().add(Z(gx()*a.r,0,gx()*a.r)),Z(gx()*14,46+Math.random()*34,gx()*14),1.2+Math.random(),4+Math.random()*4,2,Math.random()<.55?Y[Math.random()<.5?0:1]:`#6a5a6a`,0,.5,-3),this.volT-=e,r&&Math.hypot(t.pos.x-a.p.x,t.pos.z-a.p.z)<a.r&&t.pos.y>a.p.y-40&&t.pos.y<a.p.y+190&&(t.pos.y+=78*e,t.give(e),this.shake=Math.max(this.shake,.5),this.volT<=0&&(this.volT=9,this.met.add(`Volcano`),this.keep(),this.sound.boom(),t.kick=1,this.trick(`Volcano ride`,120),this.puffs.burst(a.p,30,60,1.5,6,1.8,[Y[0],Y[1],`#5a4a5a`],0,1,6,Z(0,70,0)))))}places(e){let t=this.fl,n=this.world,r=null;if(t.mode===`ground`){let e=1e9;for(let i of n.marks){let n=Math.hypot(i.pos.x-t.pos.x,i.pos.z-t.pos.z);n<Math.max(90,i.R)&&n<e&&Math.abs(i.pos.y-t.pos.y)<130&&(e=n,r=i)}}let i=t.mode===`ground`&&t.still>.2?r:null;if(i!==this.here||e>=1){i&&!i.found&&(i.found=!0,this.found.add(i.id),this.keep(),i.id!==`home`&&this.sound.found()),i&&this.target===i&&(this.target=null);let t=i===this.here;this.here=i,(!t||e>=1)&&(i?.boards.length&&!this.show&&this.opened!==i?this.look0(i):this.hud.bar(i),this.opened=i??this.opened)}let a=this.runway=t.mode===`air`&&!this.game&&!this.duel.on?this.strips(620):null,o=!!this.touch,s=``;if(a?.strip){let e=a.strip.stopAB.clone().sub(t.pos),n=-e.y,r=Math.hypot(e.x,e.z),i=e.setY(0).normalize().dot(t.fwd),c=this.input();if(t.noAuto<=0&&n>-40&&n<330&&i>.1&&r<480&&(c.gas<0||t.set<44||this.brakeT>.7))return this.land(a);a.isle.kind!==`cat`&&a.isle.kind!==`home`&&r<560&&(s=`<button data-do="land">Land at ${S4[a.id].title}</button><span>${o?`or hold Brake`:`or press <kbd>L</kbd>`}</span>`)}this.hud.prompt(t.mode===`auto`&&!t.leaving?`<span>Landing by itself. ${o?`Steer`:`Press <kbd>W</kbd>`} to fly on.</span>`:t.mode===`ground`&&!this.show&&!this.hud.parked?`<span>${o?`Stick up to drive, Boost to take off`:`<kbd>W</kbd> drive &nbsp; <kbd>Space</kbd> take off`}</span>`:this.duel.on&&t.mode===`air`&&this.duel.deck()&&t.hp<.6&&this.duel.deck()[0].distanceTo(t.pos)<1700?`<button data-do="land">Land on the carrier</button><span>and get repaired</span>`:s)}water(e){let t=this.fl;if(!(t.pos.y>17||t.mode!==`air`))for(this.spray+=e*t.speed*.55;this.spray>4;){this.spray-=4;let e=1-t.pos.y/19,n=t.right.clone().setY(0).normalize();for(let r of[-1,1])this.puffs.add(Z(t.pos.x+n.x*r*2.4-t.fwd.x*6,.5,t.pos.z+n.z*r*2.4-t.fwd.z*6),Z(n.x*r*9+t.vel.x*.2,6+e*11,n.z*r*9+t.vel.z*.2),.5,1.2+e*2.2,.8,Math.random()<.7?b_.foam:b_.sea[0],0,1.2,20)}}border(e){let t=this.fl,n=this.world,r=Math.hypot(t.pos.x,t.pos.z)-n.spec.edge,i=this.state===`fly`,a=this.duel.on,o=n.spec.key===`main`,s=a?1500:o?1100:0;t.guide=(i&&!a||r>s)&&(r>s||t.guide&&r>s-140)?t.pos.clone().negate().setY(0).normalize():null,o&&i&&!a&&r>-120&&!n.ship.visible&&this.duel.dock(),this.hud.edge(!i||a||!o||r<-260?0:r>s-200?2:1)}pose(e,t){let n=this.fl,r=this.parts,i=n.mode===`ground`,a=n.hp,o={x:n.turn*.5,y:i?0:n.pull};this.plane.position.copy(n.pos),this.plane.quaternion.copy(n.quat),i?this.plane.position.y+=Math.sin(t*38)*.012:this.plane.position.y+=Math.sin(t*2.1)*.05;let s=i?.35+Math.abs(n.speed)/60:.6+n.speed/70;r.prop.rotation.z+=s*(a<.25?.5+.5*Math.sin(t*9):1)*26*e,this.disc.visible=s>.5;let c=fx(o.x,-.55,.55),l=px(10,e);r.AL.rotation.x+=((a<.5?.7+Math.sin(t*23)*.3:c)-r.AL.rotation.x)*l,r.AR.rotation.x+=(-c-r.AR.rotation.x)*l,r.elevator.rotation.x+=(fx(-o.y*.45,-.5,.5)+(a<.25?Math.sin(t*31)*.22:0)-r.elevator.rotation.x)*l,r.rudder.rotation.y+=((a<.25?.45+Math.sin(t*27)*.15:fx(-n.turn*.4,-.5,.5))-r.rudder.rotation.y)*l,this.burn+=((this.state===`warp`||n.boosting?1:0)-this.burn)*px(12,e),this.flame.forEach((e,r)=>{e.visible=this.burn>.04;let i=1+.16*Math.sin(t*61+r*2)+.12*Math.sin(t*97+r);e.scale.set(this.burn*(.9+n.kick*.5),this.burn*(.9+n.kick*.5),this.burn*i*(1+n.kick*.9))});let u=this.skin.uniforms.uWear;u.value+=(fx(1-a,0,1)-u.value)*px(5,e)}tips(e,t){let n=this.fl,r=n.mode===`ground`||this.state!==`fly`?0:fx((n.g-.45)*1.9+(n.boosting?.75:0)+ +(n.spin>0),0,1);[-1,1].forEach((i,a)=>this.trails[a].update(t,Z(vx.x*i,vx.y,vx.z).applyQuaternion(n.quat).add(n.pos),r,e))}snapshot(e,t){let n=this.view.r,r=e.spec.edge,i=new mu(-r,r,r,-r,10,6e3),a=new wn(t,t,{samples:4}),o=X.uHaze.value.x;i.position.set(0,3e3,0),i.up.set(0,0,-1),i.lookAt(0,0,0),e.update(0,0,i,this.fl.pos),e.sea.position.set(0,0,0),e.root.updateMatrixWorld(!0);let s=e.hidden,c=s.map(e=>e.visible);s.forEach(e=>e.visible=!1),X.uHaze.value.x=0,X.uShadowOn.value=0;let l=e.sea.material.uniforms.uMap;l.value=1,X.uCam.value.set(0,900,0),n.setRenderTarget(a),n.setClearColor(b_.sea[2]),n.clear(),n.render(e.root,i);let u=new Uint8Array(t*t*4);n.readRenderTargetPixels(a,0,0,t,t,u),n.setRenderTarget(null),a.dispose(),l.value=0,s.forEach((e,t)=>e.visible=c[t]),X.uHaze.value.x=o;let d=document.createElement(`canvas`);d.width=d.height=t;let f=d.getContext(`2d`),p=f.createImageData(t,t);for(let e=0;e<t;e++)p.data.set(u.subarray((t-1-e)*t*4,(t-e)*t*4),e*t*4);for(let e=3;e<p.data.length;e+=4)p.data[e]=255;return f.putImageData(p,0,0),d}}(document.querySelector(`#c`));window.G=bx,bx.load().catch(e=>{console.error(e),document.querySelector(`.load b`).textContent=`This browser could not start the game.`});