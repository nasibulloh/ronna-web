import{$ as e,A as t,C as n,D as r,E as i,F as a,H as o,M as s,N as c,P as l,Q as u,R as d,T as f,U as p,W as m,X as h,Z as g,_,at as v,ct as y,dt as ee,et as b,f as x,ft as te,g as ne,h as S,i as re,it as C,j as ie,lt as w,m as ae,n as T,nt as E,o as oe,ot as se,r as ce,rt as le,s as D,st as O,t as k,tt as A,u as ue,w as de,x as et,y as tt,z as nt}from"./three.module-DGcG2hpU.js";var j=new le,rt=new y,it=new O,at=new O,ot=new O,st=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute(`position`),this.normalAttribute=this.geometry.getAttribute(`normal`),this.colorAttribute=this.geometry.getAttribute(`color`),this.uvAttribute=this.geometry.getAttribute(`uv`),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,i=new Float32Array(r);for(let a=0;a<r;a++){let r=1,o=3*a,s=3*a+1,c=3*a+2;e&&(o=e.getX(o),s=e.getX(s),c=e.getX(c)),n&&(r=n.getX(o)+n.getX(s)+n.getX(c)),j.a.fromBufferAttribute(t,o),j.b.fromBufferAttribute(t,s),j.c.fromBufferAttribute(t,c),r*=j.getArea(),i[a]=r}let a=new Float32Array(r),o=0;for(let e=0;e<r;e++)o+=i[e],a[e]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let i=this.sampleFaceIndex();return this.sampleFace(i,e,t,n,r)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=Math.ceil((n+r)/2);if(a===0||t[a-1]<=e&&t[a]>e){i=a;break}e<t[a]?r=a-1:n=a+1}return i}sampleFace(e,t,n,r,i){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let s=this.indexAttribute,c=e*3,l=e*3+1,u=e*3+2;return s&&(c=s.getX(c),l=s.getX(l),u=s.getX(u)),j.a.fromBufferAttribute(this.positionAttribute,c),j.b.fromBufferAttribute(this.positionAttribute,l),j.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(j.a,a).addScaledVector(j.b,o).addScaledVector(j.c,1-(a+o)),n!==void 0&&(this.normalAttribute===void 0?j.getNormal(n):(j.a.fromBufferAttribute(this.normalAttribute,c),j.b.fromBufferAttribute(this.normalAttribute,l),j.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(j.a,a).addScaledVector(j.b,o).addScaledVector(j.c,1-(a+o)).normalize())),r!==void 0&&this.colorAttribute!==void 0&&(j.a.fromBufferAttribute(this.colorAttribute,c),j.b.fromBufferAttribute(this.colorAttribute,l),j.c.fromBufferAttribute(this.colorAttribute,u),rt.set(0,0,0).addScaledVector(j.a,a).addScaledVector(j.b,o).addScaledVector(j.c,1-(a+o)),r.r=rt.x,r.g=rt.y,r.b=rt.z),i!==void 0&&this.uvAttribute!==void 0&&(it.fromBufferAttribute(this.uvAttribute,c),at.fromBufferAttribute(this.uvAttribute,l),ot.fromBufferAttribute(this.uvAttribute,u),i.set(0,0).addScaledVector(it,a).addScaledVector(at,o).addScaledVector(ot,1-(a+o))),this}},ct=new k,M=new y,lt=class extends n{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new _([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new _([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new de(t,6,1);return this.setAttribute(`instanceStart`,new f(n,3,0)),this.setAttribute(`instanceEnd`,new f(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new de(t,6,1);return this.setAttribute(`instanceColorStart`,new f(n,3,0)),this.setAttribute(`instanceColorEnd`,new f(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new te(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new k);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ct.setFromBufferAttribute(t),this.boundingBox.union(ct))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new b),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)M.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(M)),M.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(M));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}};v.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new O(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},g.line={uniforms:se.merge([v.common,v.fog,v.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ut=class extends u{static get type(){return`LineMaterial`}constructor(e){super({uniforms:se.clone(g.line.uniforms),vertexShader:g.line.vertexShader,fragmentShader:g.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},N=new w,P=new y,F=new y,I=new w,L=new w,R=new w,z=new y,B=new ie,V=new r,dt=new y,H=new k,en=new b,U=new w,W,G;function tn(e,t,n){return U.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),U.multiplyScalar(1/U.w),U.x=G/n.width,U.y=G/n.height,U.applyMatrix4(e.projectionMatrixInverse),U.multiplyScalar(1/U.w),Math.abs(Math.max(U.x,U.y))}function nn(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){V.start.fromBufferAttribute(i,r),V.end.fromBufferAttribute(a,r),V.applyMatrix4(n);let o=new y,s=new y;W.distanceSqToSegment(V.start,V.end,s,o),s.distanceTo(o)<G*.5&&t.push({point:s,pointOnLine:o,distance:W.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function rn(e,n,r){let i=n.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,c=s.attributes.instanceStart,l=s.attributes.instanceEnd,u=Math.min(s.instanceCount,c.count),d=-n.near;W.at(1,R),R.w=1,R.applyMatrix4(n.matrixWorldInverse),R.applyMatrix4(i),R.multiplyScalar(1/R.w),R.x*=a.x/2,R.y*=a.y/2,R.z=0,z.copy(R),B.multiplyMatrices(n.matrixWorldInverse,o);for(let n=0,s=u;n<s;n++){if(I.fromBufferAttribute(c,n),L.fromBufferAttribute(l,n),I.w=1,L.w=1,I.applyMatrix4(B),L.applyMatrix4(B),I.z>d&&L.z>d)continue;if(I.z>d){let e=I.z-L.z,t=(I.z-d)/e;I.lerp(L,t)}else if(L.z>d){let e=L.z-I.z,t=(L.z-d)/e;L.lerp(I,t)}I.applyMatrix4(i),L.applyMatrix4(i),I.multiplyScalar(1/I.w),L.multiplyScalar(1/L.w),I.x*=a.x/2,I.y*=a.y/2,L.x*=a.x/2,L.y*=a.y/2,V.start.copy(I),V.start.z=0,V.end.copy(L),V.end.z=0;let s=V.closestPointToPointParameter(z,!0);V.at(s,dt);let u=t.lerp(I.z,L.z,s),f=u>=-1&&u<=1,p=z.distanceTo(dt)<G*.5;if(f&&p){V.start.fromBufferAttribute(c,n),V.end.fromBufferAttribute(l,n),V.start.applyMatrix4(o),V.end.applyMatrix4(o);let t=new y,i=new y;W.distanceSqToSegment(V.start,V.end,i,t),r.push({point:i,pointOnLine:t,distance:W.origin.distanceTo(i),object:e,face:null,faceIndex:n,uv:null,uv1:null})}}}var an=class extends s{constructor(e=new lt,t=new ut({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)P.fromBufferAttribute(t,e),F.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+P.distanceTo(F);let i=new de(r,2,1);return e.setAttribute(`instanceDistanceStart`,new f(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new f(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;W=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;G=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),en.copy(o.boundingSphere).applyMatrix4(a),c=n?G*.5:tn(r,Math.max(r.near,en.distanceToPoint(W.origin)),s.resolution),en.radius+=c,W.intersectsSphere(en)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),H.copy(o.boundingBox).applyMatrix4(a),l=n?G*.5:tn(r,Math.max(r.near,H.distanceToPoint(W.origin)),s.resolution),H.expandByScalar(l),W.intersectsBox(H)!==!1&&(n?nn(this,t):rn(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(N),this.material.uniforms.resolution.value.set(N.z,N.w))}},on=class extends h{constructor(){super();let e=new T;e.deleteAttribute(`uv`);let t=new a({side:1}),n=new a,r=new o(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new s(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let c=new s(e,n);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new s(e,n);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let u=new s(e,n);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let d=new s(e,n);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let f=new s(e,n);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let p=new s(e,n);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let m=new s(e,K(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let h=new s(e,K(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let g=new s(e,K(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new s(e,K(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let v=new s(e,K(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let y=new s(e,K(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function K(e){let t=new c;return t.color.setScalar(e),t}var q=(e,t,n)=>new y(e,t,n||0),J=Math.PI,Y=(t,n,r,i=.06)=>{let a=new e,o=t/2,s=n/2,c=Math.min(i,o*.98,s*.98);a.moveTo(-o+c,-s),a.lineTo(o-c,-s),a.absarc(o-c,-s+c,c,-J/2,0),a.lineTo(o,s-c),a.absarc(o-c,s-c,c,0,J/2),a.lineTo(-o+c,s),a.absarc(-o+c,s-c,c,J/2,J),a.lineTo(-o,-s+c),a.absarc(-o+c,-s+c,c,J,J*1.5);let l=new ne(a,{depth:r,bevelEnabled:!1,curveSegments:8});return l.translate(0,0,-r/2),l},X=(e,t,n,r,i,a,o)=>(i&&e.rotateX(i),a&&e.rotateY(a),o&&e.rotateZ(o),e.translate(t||0,n||0,r||0),e),Z=(e,t,n)=>new C(new D(e,!!n),e.length*10,t,12,!!n),Q=(e,t,n=.03)=>{let r=new ne(e,{depth:t,bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelSegments:3,curveSegments:24});return r.translate(0,0,-t/2),r},sn=(e,t,n)=>{let r=t.clone().sub(e),i=new x(n,n,r.length(),10);i.applyQuaternion(new m().setFromUnitVectors(q(0,1,0),r.clone().normalize()));let a=e.clone().add(t).multiplyScalar(.5);return i.translate(a.x,a.y,a.z),i};function cn(){let e=new et(1,70),t=e.attributes.position,n=new Float32Array(t.count),r=q(0,0,0);for(let e=0;e<t.count;e++){r.fromBufferAttribute(t,e).normalize();let i=r.z<0?-1:1,a=Math.abs(r.z),o=r.x*5.2+1.1*Math.sin(r.y*5.1+a*2.3)+.7*Math.sin(a*7.4+r.x*3.1),s=r.y*5.6+1.2*Math.sin(r.x*4.7-a*2.9)+.6*Math.sin(r.y*6.3+1.7),c=a*5.3+1.1*Math.sin(r.x*3.7+r.y*4.1),l=Math.sin(o)*Math.cos(s)+Math.sin(s)*Math.cos(c)+Math.sin(c)*Math.cos(o),u=1-Math.min(1,Math.abs(l)*1.7),d=Math.exp(-a*a*190)*(r.y>-.25?1:.3),f=1-.085*u*u-.2*d,p=r.x*1.42*f,m=r.y*1.02*f,h=a*1.12*f;m<-.3&&(m=-.3+(m+.3)*.5),p>0&&(m-=.12*p*p),p>.2&&m<-.2&&(m+=.1*(p-.2)),t.setXYZ(e,p,m+.22,i*(h+.015)),n[e]=Math.max(.02,(1-u)**1.6*(1-d*.95))}return e.setAttribute(`lum`,new ce(n,1)),e.computeVertexNormals(),e}function ln(){let e=new et(1,34),t=e.attributes.position,n=new Float32Array(t.count);for(let e=0;e<t.count;e++){let r=t.getY(e),i=Math.abs(Math.sin(r*17)),a=1-.06*(1-i);n[e]=.05+.95*i*i,t.setXYZ(e,t.getX(e)*.5*a-.78,r*.3*a-.5,t.getZ(e)*.62*a)}return e.setAttribute(`lum`,new ce(n,1)),e.computeVertexNormals(),e}var $={ai:()=>({q:[[cn(),0,26],[ln(),1,12],[X(new x(.13,.1,.62,20),-.5,-.82,0,0,0,-.3),1,7]],bur:[.12,-.5,0],ay:.5}),veb:()=>({q:[[new A(.92,64,40),0,13],[X(new E(1.5,.022,10,160),0,0,0,J/2-.32,0,.2),1,0],[X(Y(1.18,.8,.05,.08),-.98,.5,.86,0,.3),0,0],[X(Y(1.02,.05,.02,.02),-.94,.74,.9,0,.3),1,0],[X(Y(.5,1,.06,.1),1.06,-.36,.9,0,-.34),0,0],[X(Y(.3,.1,.03,.05),1.09,-.66,.95,0,-.34),1,0]],bur:[.16,.1,0],ay:.28}),erp:()=>{let e=[[Y(.86,.86,.86,.1),1,0]];return[[1.32,.5,.1],[-1.3,.55,.2],[.95,-.92,.5],[-1.02,-.86,.45],[.12,1.12,-.2],[.1,-.2,-1.45]].forEach(t=>{let n=q(...t);e.push([X(Y(.44,.44,.44,.06),...t),0,0],[sn(q(0,0,0),n,.022),0,0])}),{q:e,bur:[.42,.6,0],ay:.3}},hrm:()=>{let e=(e,t,n,r)=>[[X(new A(.33*n,40,28),e,.62*n+.1,t),r,8],[X(new i(Array.from({length:22},(e,t)=>new O(.68*n*Math.sqrt(1-(t/21)**3.2),t/21*.86*n)),56),e,-.68*n+.1,t),r,9]];return{q:[...e(0,.35,1.22,1),...e(-1.06,-.35,.94,0),...e(1.06,-.35,.94,0)],bur:[.12,0,0],ay:.34}},uiux:()=>{let t=[[X(Q(new e([[0,0],[0,-1.62],[.4,-1.24],[.66,-1.82],[.94,-1.7],[.68,-1.13],[1.2,-1.1]].map(e=>new O(...e))),.22,.04),.28,.5,.55),1,0],[X(Z([q(-1.5,-.5),q(-1,.95),q(.1,.9),q(.5,-.1),q(1.4,.4),q(1.6,1.15)],.035),0,0,0),0,0],[sn(q(-1.5,-.5),q(-1.62,1.18),.014),0,0],[sn(q(1.6,1.15),q(.9,1.42),.014),0,0]];return[[-1.5,-.5],[.28,.5],[1.6,1.15],[-1.62,1.18],[.9,1.42]].forEach((e,n)=>t.push([X(n<3?Y(.2,.2,.2,.03):new A(.09,20,14),e[0],e[1],0),0,n<3?0:4])),{q:t,bur:[0,-.22,0],ay:.3}},uy:()=>{let t=new e([[-1.05,0],[1.05,0],[1.05,1.02],[0,1.86],[-1.05,1.02]].map(e=>new O(...e))),n=[[-1.28,.9],[0,1.95],[1.28,.9],[1.28,1.06],[0,2.12],[-1.28,1.06]].map(e=>new O(...e)),r=-.98;return{q:[[X(Q(t,1.5,0),0,r,0),0,0],[X(Q(new e(n),1.76,.01),0,r,0),0,0],[X(Y(.42,.8,.08,.02),-.42,-.58,.78),1,0],[X(Y(.56,.46,.08,.02),.46,-.41999999999999993,.78),1,0],[X(Y(.03,.46,.1,.01),.46,-.41999999999999993,.79),0,0],[X(Y(.06,.5,.5,.02),1.06,-.41999999999999993,-.2),1,0],[X(Y(.24,.6,.24,.02),.62,.74,-.36),0,0],[X(Y(3.1,.05,2.5,.02),0,-1.01,0),0,0]],bur:[.24,-.62,0],ay:.34}},integratsiya:()=>{let e=e=>{let t=[];for(let e=0;e<40;e++){let n=e/40*2*J,r=Math.cos(n),i=Math.sin(n);t.push(q(.62*Math.sign(r)*Math.abs(r)**.55*1.35,.5*Math.sign(i)*Math.abs(i)**.7,0))}return Z(t,.15,!0)};return{q:[[X(e(),-.62,.1,0,.55),0,0],[X(e(),.62,-.1,0,-.75),1,0]],bur:[.1,-.3,.32],ay:.42}},data:()=>{let e=[];return[.55,.95,.74,1.4,1.95].forEach((t,n)=>e.push([X(Y(.38,t,.38,.05),-1.16+n*.58,-1+t/2,0),+(n===4),0])),e.push([Z([q(-1.3,-.1,.1),q(-.6,.32,.1),q(-.02,.16,.1),q(.58,.82,.1),q(1.24,1.42,.1)],.028),1,0],[X(Y(3.3,.05,1.1,.02),0,-1.05,0),0,0]),{q:e,bur:[.2,-.46,0],ay:.34}},himoya:()=>{let t=new e;t.moveTo(0,1.42),t.bezierCurveTo(.42,1.12,.82,1,1.2,.98),t.bezierCurveTo(1.26,-.18,.84,-1.02,0,-1.48),t.bezierCurveTo(-.84,-1.02,-1.26,-.18,-1.2,.98),t.bezierCurveTo(-.82,1,-.42,1.12,0,1.42);let n=[[-.62,.02],[-.42,.22],[-.12,-.08],[.46,.52],[.66,.32],[-.12,-.48]].map(e=>new O(...e));return{q:[[Q(t,.3,.07),0,0],[X(Q(new e(n),.16,.02),0,.02,.3),1,0],[X(new E(1.78,.016,8,160),0,0,0,J/2-.25,0,.3),1,0]],bur:[.05,-.36,0],ay:.42}},devops:()=>{let e=e=>{let t=1+Math.sin(e)**2;return q(1.62*Math.cos(e)/t,1.62*Math.sin(e)*Math.cos(e)/t*1.25,.3*Math.sin(e))},t=(t,n)=>{let r=[];for(let i=0;i<=26;i++)r.push(e(t+(n-t)*i/26));return Z(r,.17)};return{q:[[t(-J/2,J/2),1,0],[t(J/2,J*1.5),0,0]],bur:[.12,-.26,0],ay:.36,oq:e}},yordam:()=>({q:[[Z(Array.from({length:15},(e,t)=>q(-Math.cos(t/14*J)*1.08,Math.sin(t/14*J)*1.2+.08,0)),.08),0,0],[X(new oe(.25,.42,10,30),-1.08,-.16,0),0,9],[X(new oe(.25,.42,10,30),1.08,-.16,0),0,9],[Z([q(1.12,-.55),q(1.05,-.98,.2),q(.62,-1.2,.5),q(.2,-1.2,.62)],.036),0,0],[X(new oe(.12,.2,8,24),.08,-1.2,.64,0,0,J/2),1,6],...[.34,.62].map(e=>[X(new E(e,.026,8,60,J*.62),0,-.34,0,0,0,J*.19),1,0]),[X(new A(.09,20,14),0,-.34,0),1,4]],bur:[.06,-.4,0],ay:.4}),konsalting:()=>{let t=t=>Q(new e([[-.2,0],[0,1.02*t],[.2,0]].map(e=>new O(...e))),.1,.02),n=[[new E(1.36,.1,10,140),0,0],[new E(1.14,.014,8,120),0,0],[X(t(1),0,0,0,0,0,-.62),1,0],[X(t(-1),0,0,0,0,0,-.62),0,0],[X(new x(.09,.09,.2,24),0,0,.04,J/2),0,0]];for(let e=0;e<12;e++){let t=e/12*2*J;n.push([X(Y(.035,e%3?.09:.19,.05,.01),Math.sin(t)*.99,Math.cos(t)*.99,0,0,0,-t),+!e,0])}return{q:n,bur:[-.12,-.42,0],ay:.42}}};function un(e,t){let n=e.attributes.position,r=e.index,i=[];e.computeBoundingBox();let a=e.boundingBox,o=r?r.count:n.count,s=q(),c=q(),l=q(),u=e=>r?r.getX(e):e;for(let e=0;e<o;e+=3){s.fromBufferAttribute(n,u(e)),c.fromBufferAttribute(n,u(e+1)),l.fromBufferAttribute(n,u(e+2));let r=Math.min(s.y,c.y,l.y),o=Math.max(s.y,c.y,l.y),d=a.max.y-a.min.y;for(let e=Math.max(0,Math.ceil((r-a.min.y)/d*t-.5));e<t;e++){let n=a.min.y+(e+.5)/t*d;if(n>o)break;if(n<r)continue;let u=[];[[s,c],[c,l],[l,s]].forEach(([e,t])=>{if((e.y-n)*(t.y-n)<0){let r=(n-e.y)/(t.y-e.y);u.push(e.x+(t.x-e.x)*r,n,e.z+(t.z-e.z)*r)}}),u.length===6&&i.push(...u)}}return i}var dn=e=>Array.from(new S(e,24).attributes.position.array);window.RonnaTimsol=function(e,t,n){let r=innerWidth<901,i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=r?42e3:12e4,f=document.createElement(`canvas`);f.className=`tm-cv`,f.setAttribute(`aria-hidden`,`true`),e.insertBefore(f,e.firstChild);let m=new ee({canvas:f,antialias:!0,alpha:!0,powerPreference:`high-performance`});m.setClearColor(0,0),m.toneMapping=4;let g=new h,_=new nt(30,1,.1,60),v=new tt;_.position.set(0,0,9),g.add(v);let y=1,b=1,x=new ae(0xff1226,9),te=new ae(0xffe9dc,2.6),ne=new o(0xff2a3a,30,14);x.position.set(4,1.5,-2.5),te.position.set(-3,4,4),ne.position.set(-3.5,-2.5,2),g.add(x,te,ne);let S={},C=Math.random;function ie(e){let t=S[e]=S[e]||{};if(t.P)return t;let n=t.t=t.t||$[e](),r=new Float32Array(a*3),i=new Float32Array(a*4),o=new Float32Array(a*3),c=n.q.map(([e])=>{let t=new s(e.index?e.toNonIndexed():e),n=t.geometry.attributes.position,r=q(),i=q(),a=q(),o=0;for(let e=0;e<n.count;e+=3)r.fromBufferAttribute(n,e),i.fromBufferAttribute(n,e+1).sub(r),a.fromBufferAttribute(n,e+2).sub(r),o+=i.cross(a).length()/2;return{s:o**.72,k:(t.geometry.attributes.lum?new st(t).setWeightAttribute(`lum`):new st(t)).build(),lum:t.geometry.attributes.lum,m:t}}),l=c.reduce((e,t)=>e+t.s,0),u=q(),d=q(),f=0;c.forEach((e,t)=>{let s=t===c.length-1?a-f:Math.round(a*e.s/l),p=n.q[t][1],m=e.lum?null:dn(n.q[t][0]),h=m?m.length/6:0,g=new Float32Array(h);if(h){let e=0;for(let t=0;t<h;t++)e+=Math.hypot(m[t*6+3]-m[t*6],m[t*6+4]-m[t*6+1],m[t*6+5]-m[t*6+2]),g[t]=e}let _=e=>{let t=0,n=h-1;for(;t<n;){let r=t+n>>1;g[r]<e?t=r+1:n=r}return t};for(let t=0;t<s&&f<a;t++,f++){let n=1;if(h&&t<s*.34){let e=_(C()*g[h-1])*6,t=C();u.set(m[e]+(m[e+3]-m[e])*t,m[e+1]+(m[e+4]-m[e+1])*t,m[e+2]+(m[e+5]-m[e+2])*t),n=1.25,d.set(0,0,0)}else e.k.sample(u,d),n=e.lum?.95:.55;let a=C()<.05?.14:.008;r[f*3]=u.x+(C()-.5)*a,r[f*3+1]=u.y+(C()-.5)*a,r[f*3+2]=u.z+(C()-.5)*a,o.set([d.x,d.y,d.z],f*3);let c=p?[1,.1,.13]:C()<.035?[1,.25,.2]:[.96,.9,.87];i.set([c[0],c[1],c[2],n],f*4)}});let p=Array.from({length:a},(e,t)=>t);for(let e=a-1;e>0;e--){let t=Math.floor(C()*(e+1));[p[e],p[t]]=[p[t],p[e]]}let m=new Float32Array(a*3),h=new Float32Array(a*4),g=new Float32Array(a*3);return p.forEach((e,t)=>{g.set(o.subarray(e*3,e*3+3),t*3),m.set(r.subarray(e*3,e*3+3),t*3),h.set(i.subarray(e*4,e*4+4),t*4)}),t.P=m,t.C=h,t.N=g,t}let w={uM:{value:0},uT:{value:0},uPx:{value:2},uA:{value:0},uK:{value:0}},T=new re;[`position`,`b`,`n1`,`n2`].forEach(e=>T.setAttribute(e,new ce(new Float32Array(a*3),3))),[`c1`,`c2`,`s`].forEach(e=>T.setAttribute(e,new ce(new Float32Array(a*4),4)));{let e=T.attributes.s.array;for(let t=0;t<e.length;t++)e[t]=C()}let E=new p(T,new u({uniforms:w,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`uniform float uM, uT, uPx, uA; attribute vec3 b, n1, n2; attribute vec4 c1, c2, s; varying vec4 vC;
      void main(){ float m = clamp((uM*1.7 - s.x*.7), 0., 1.); m = m*m*(3. - 2.*m); vec3 p = mix(position, b, m); float y = sin(m*3.14159);
        vec3 oq = vec3((s.y - .5)*9. , sin(s.y*7. + uT*.6)*.55 + (s.z - .5)*.8*(1. - abs(s.y - .5)), (s.w - .5)*2.2); p = mix(p, oq, y*.72);   // between two signs: the stream
        p += .012*vec3(sin(uT*.9 + s.x*40.), cos(uT*.8 + s.y*40.), sin(uT*.7 + s.z*40.)); float kel = 1. - uA; p = mix(p, oq*1.2, kel*kel);
        vec4 q = modelViewMatrix*vec4(p, 1.); gl_Position = projectionMatrix*q; float old = smoothstep(-10.6, -7.6, q.z), z = .55 + .9*s.w*s.w + (s.z > .985 ? 1.6 : 0.); gl_PointSize = uPx*z*(9./-q.z); vec4 c = mix(c1, c2, m); vec3 nn = mix(n1, n2, m); float ol = length(nn) < .5 ? 1. : dot(normalize(normalMatrix*nn), normalize(-q.xyz)); ol = mix(.05 + .95*smoothstep(-.05, .3, ol), 1., y);   // the far side stays dim, so the shape reads
        vC = vec4(c.rgb, c.a*ol*(.2 + .8*old)*(.62 + .38*sin(uT*(1. + 2.5*s.y) + s.x*50.))*(1. - .45*y)*uA); }`,fragmentShader:`varying vec4 vC; void main(){ float r = length(gl_PointCoord - .5)*2.; float a = exp(-r*r*3.2)*(1. - smoothstep(.8, 1., r)); gl_FragColor = vec4(vC.rgb, a*vC.a*1.6); }`}));E.frustumCulled=!1,v.add(E);let oe=-1,se=-1;function le(e,n){if(e===oe&&n===se)return;oe=e,se=n;let r=ie(t[e]),i=ie(t[n]),a=T.attributes;a.position.array.set(r.P),a.b.array.set(i.P),a.n1.array.set(r.N),a.n2.array.set(i.N),a.c1.array.set(r.C),a.c2.array.set(i.C),[`position`,`b`,`n1`,`n2`,`c1`,`c2`].forEach(e=>a[e].needsUpdate=!0)}let D={},O={},k=[],A=(e,t,n)=>{let r=new ut({color:e,linewidth:t,transparent:!0,opacity:n,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201});return r._o=n,r._c=new ue(e),k.push(r),r},de=[A(0xfff1ea,1.5,.95),A(0xffb9a4,5,.16),A(0xff8a70,13,.05)],et=[A(0xff3546,1.8,1),A(0xff1a2e,6,.26),A(0xe10014,16,.1)],j=new c({color:328966,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:2});function rt(e){if(D[e])return D[e];let t=(S[e]=S[e]||{}).t=S[e].t||$[e](),n=D[e]=new tt,r=[[],[]];return t.q.forEach(([e,t,i])=>{let a=i?un(e,i):dn(e),o=r[t];for(let e=0;e<a.length;e++)o.push(a[e]);n.add(new s(e,j))}),r.forEach((e,t)=>{if(!e.length)return;let r=new lt().setPositions(e);(t?et:de).forEach(e=>{let t=new an(r,e);t.renderOrder=2,n.add(t)})}),v.add(n),n}let it=null,at=[new l({color:2763826,metalness:.9,roughness:.28,clearcoat:.7,clearcoatRoughness:.25}),new l({color:0xc00014,metalness:.35,roughness:.28,clearcoat:1,clearcoatRoughness:.12,emissive:0xe10014,emissiveIntensity:.13})];function ot(e){if(O[e])return O[e];it||(it=new d(m).fromScene(new on,.03).texture,at.forEach(e=>{e.envMap=it,e.envMapIntensity=.85}));let t=(S[e]=S[e]||{}).t=S[e].t||$[e](),n=O[e]=new tt;return t.q.forEach(([e,t])=>n.add(new s(e,at[t]))),v.add(n),n}let ct=0,M=!1,N=0,P=0,F=0,I=0,L=0,R=0,z=0,B={usl:n||1};function V(){y=e.clientWidth,b=e.clientHeight;let t=Math.min(devicePixelRatio||1,r?2:1.5);m.setPixelRatio(t),m.setSize(y,b,!1),_.aspect=y/b,_.updateProjectionMatrix(),w.uPx.value=t*(r?1.9:2.7)*Math.max(.7,Math.min(1.25,b/980)),k.forEach(e=>e.resolution.set(y,b))}function dt(){let e=18*Math.tan(15*J/180),t=e*y/b;if(y<901){let n=Math.min(t/4.1,e*.4/3.3);return[0,-e*.22,n]}return[t*.2,e*.01,Math.min(e/4.35,t*.5/4)]}function H(e){N=M?requestAnimationFrame(H):0;let n=e/1e3,r=Math.min(.05,n-F||.016);F=n,P+=(+!!M-P)*(1-Math.exp(-r*2.4)),i&&(P=1),w.uT.value=n,w.uA.value=P;let a=Math.min(t.length-1,Math.floor(ct)),o=Math.min(t.length-1,a+1),s=ct-a,c=s<.5?a:o,[l,u,d]=dt(),f=B.usl;R+=(I-R)*.05,z+=(L-z)*.05,v.position.set(l,u,0);let p=(S[t[a]]=S[t[a]]||{}).t=S[t[a]].t||$[t[a]](),h=(S[t[o]]=S[t[o]]||{}).t=S[t[o]].t||$[t[o]](),y=s*s*(3-2*s),ee=e=>p.bur[e]+(h.bur[e]-p.bur[e])*y,b=i?0:Math.sin(n*.42)*(p.ay+(h.ay-p.ay)*y);v.rotation.set(ee(0)+z*.16,ee(1)+b+R*.3,ee(2)),E.visible=f===1;for(let e in D)D[e].visible=!1;for(let e in O)O[e].visible=!1;let x=f===1?1:.86+.14*Math.abs(1-2*s);if(v.scale.setScalar(d*x),f===1)le(a,o),w.uM.value=s;else{let e=f===2?rt(t[c]):ot(t[c]),n=Math.min(1,Math.abs(1-2*s)*2.2)*P;e.visible=n>.01,e.rotation.y=(s<.5?s:s-1)*1.6,f===2?k.forEach(e=>{e.opacity=e._o*n,e.color.copy(e._c).multiplyScalar(e._o*n)}):v.scale.setScalar(d*(.3+.7*n))}m.render(g,_)}return V(),addEventListener(`resize`,V),addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(I=e.clientX/innerWidth-.5,L=e.clientY/innerHeight-.5)},{passive:!0}),{p:e=>{ct=e},kor:e=>{M!==e&&(M=e,e&&!N&&(F=0,N=requestAnimationFrame(H)))},uslub:e=>{B.usl=e,P=e===1?0:.4},st:B}},dispatchEvent(new Event(`ronna:timsol`));