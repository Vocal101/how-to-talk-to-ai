# Developer dictionary

Find a symptom, learn the term, then copy the instruction into a task. The offline app also lets you search, favorite and combine these instructions.

## Lighting & shadows

### Contact shadows

*“My character looks like it’s floating”*

Small shadows at points where surfaces almost touch help feet, wheels and props look grounded.

> Check that feet and props actually touch the ground. Then refine contact shadows at those points and verify they stay attached as the camera moves.

[Contact shadows](https://dev.epicgames.com/documentation/en-us/unreal-engine/contact-shadows-in-unreal-engine) · [3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

### Shadow bias

*“There’s a gap below every shadow”*

A small depth offset prevents a surface from casting a shadow on itself. Too much can make the shadow pull away.

> Tune shadow bias and normal bias on the problem light. Compare the gap under a shoe with self-shadowing on a sloped surface before and after.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html) · [Shadow mapping](https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping)

### Penumbra

*“The shadow edges look cut out”*

The penumbra is the partially lit band at a shadow’s edge. A larger apparent light source usually makes it wider.

> Keep shadows tight where objects touch the ground and let the penumbra broaden with separation. Adjust source size or the supported soft-shadow method and compare a close and distant caster.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html) · [Shadow mapping](https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping)

### Ambient occlusion (AO)

*“The corners look flat and hollow”*

A shading approximation that darkens creases where nearby geometry blocks ambient light. SSAO estimates this from the screen view.

> Use subtle ambient occlusion around recesses and joints. Check the result in motion and reduce radius or strength if dark halos form around silhouettes.

[Environment and post-processing](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Global illumination (GI)

*“Sunlit rooms have pitch-black corners”*

A lighting system that accounts for light reaching objects indirectly after bouncing off other surfaces.

> Check the available global illumination options for this renderer. Add believable bounced light to the room, keep the sun direction clear and compare the cost with the original scene.

[Global illumination](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/introduction_to_global_illumination.html)

### Key light

*“I can’t tell where the light comes from”*

The dominant light that establishes the direction and form of a subject.

> Establish a single motivated key light from the strongest visible source. Turn the other lights back on one at a time and keep the main shadow direction readable.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

### Fill light

*“One side of the face disappears”*

Secondary light that lifts shadows and controls contrast relative to the main light.

> Use soft fill light or bounced light to recover shadow detail on the face. Preserve the key light’s modeling and avoid a second distracting shadow.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html) · [Global illumination](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/introduction_to_global_illumination.html)

### Rim light

*“The player blends into the background”*

Light from behind or beside a subject that catches its outline.

> Use a restrained rim light from a plausible source to separate the player from the background. Check both dark and bright locations so it never becomes a constant glowing outline.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Directional light

*“The sun behaves like a nearby lamp”*

A light whose rays travel in parallel, useful for a distant source such as the sun.

> Use a directional light for the sun. Match the sky, highlights and cast shadows to its angle, then compare the same object at opposite ends of the map.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

### Point light

*“The lamp should light the room around it”*

A local light that sends light out in all directions from one position. Some engines call it an omni light.

> Use a point light inside the fixture. Tune its range and falloff at real scene scale, checking nearby walls for light leaking through them.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

### Spotlight

*“I need a cone of light”*

A directed local light with an angle and a transition near the boundary of the beam.

> Use a spotlight for the beam. Tune its inner and outer cone, falloff and shadow settings so the center is clear and the edge rolls off gradually.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

### Cascaded shadow maps (CSM)

*“Outdoor shadows pop as I move”*

A technique that divides the camera’s view by distance so nearby sun shadows can receive more detail.

> Inspect the directional shadow cascades while walking forward. Adjust split distances, blending and shadow range to reduce visible transitions without wasting detail at the horizon.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

### Baked lighting & lightmaps

*“Static rooms cost too much to light”*

Lighting is computed ahead of time and stored, often in textures aligned to the scenery.

> Bake lighting for static geometry if supported. Verify lightmap UV padding and resolution, then check that movable characters still fit the scene and doors behave correctly.

[Lightmap global illumination](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/using_lightmap_gi.html)

### Volumetric lighting

*“I want visible sunlight through the window”*

Scattering in a volume such as dust or mist makes light beams visible in the air.

> Create restrained light shafts with localized volumetric fog where supported. Preserve visibility of the player and compare frame time with the effect disabled.

[Volumetric fog](https://docs.godotengine.org/en/stable/tutorials/3d/volumetric_fog.html)

### Shadow map resolution

*“The shadow looks like square pixels”*

A shadow map stores depth from a light’s viewpoint. Spreading the same number of samples over more space reduces detail.

> Inspect shadow map resolution and the area each light covers. Tighten the useful range before increasing resolution, then compare fine edges and frame time on the same route.

[3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html) · [Shadow mapping](https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping)

### Ambient light

*“Everything is evenly bright and flat”*

A broad contribution to scene lighting, often based on a color or the sky. Too much can wash out directional shading.

> Check the ambient light separately from the main light. Lower excessive ambient fill, recover shape through directional shading and verify shadow detail indoors and outside.

[Environment and post-processing](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html) · [3D lights and shadows](https://docs.godotengine.org/en/stable/tutorials/3d/lights_and_shadows.html)

## Reflections & materials

### Roughness

*“Everything looks like shiny plastic”*

A surface property that spreads reflections. Low roughness gives crisp highlights and high roughness gives broader ones.

> Vary material roughness by surface and wear. Compare wood, metal and fabric under the same moving light and remove the uniform plastic sheen.

[Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/) · [PBR theory](https://learnopengl.com/PBR/Theory)

### Screen-space reflections (SSR)

*“Reflections vanish at the screen edge”*

SSR traces against information visible to the camera. Reflected objects outside the frame can disappear.

> Rotate the camera until the reflected object leaves the frame. If screen-space reflections drop out, blend in a suitable fallback such as a local reflection probe.

[Reflection probes](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/reflection_probes.html) · [Planar reflections](https://dev.epicgames.com/documentation/en-us/unreal-engine/planar-reflections-in-unreal-engine)

### Reflection probe

*“The armor reflects the wrong room”*

A captured view of the surroundings used to approximate reflections near a specific location.

> Place reflection probes for distinct spaces. Check their bounds, capture timing and blending by carrying a shiny object through a doorway.

[Reflection probes](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/reflection_probes.html)

### Planar reflection

*“I want a mirror that works off screen”*

A mirrored view of the scene rendered across a flat surface. It can be accurate and expensive.

> Evaluate a planar reflection for the main flat mirror or water surface. Check off-screen objects, camera clipping and the extra render cost on target hardware.

[Planar reflections](https://dev.epicgames.com/documentation/en-us/unreal-engine/planar-reflections-in-unreal-engine)

### Physically based rendering (PBR)

*“Materials look good in only one scene”*

A family of shading models that describes how surfaces interact with light using physical properties.

> Check the PBR material inputs under neutral, indoor and outdoor lighting. Correct color space, roughness and metalness before compensating with extra lights.

[Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Metalness

*“The metal looks like gray paint”*

The metallic input distinguishes exposed metal from insulating surfaces such as paint, plastic and rust.

> Separate bare metal from paint and corrosion in the metalness map. Check that exposed metal has an environment to reflect before brightening its base color.

[Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/)

### Base color / albedo

*“Shadows seem painted onto the object”*

The underlying material color. In a metallic workflow it also controls the tint of reflections on bare metal.

> Inspect the base color map without scene lighting. Remove unintended baked highlights and directional shadows so the asset can relight naturally.

[Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Specular highlight

*“The bright glint looks wrong”*

A view-dependent reflection of a light source on a surface.

> Move the camera and key light separately. Check that the specular highlight follows the material normals and adjust its spread with roughness before changing light power.

[PBR theory](https://learnopengl.com/PBR/Theory) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Fresnel effect

*“Water looks equally reflective at every angle”*

For surfaces such as water, reflections typically get stronger as you look along the surface at a grazing angle.

> Check the Fresnel response at a steep and a grazing angle. Balance reflection and transmission so shallow water is clearer from above and more reflective near the horizon.

[PBR theory](https://learnopengl.com/PBR/Theory) · [Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/)

### Refraction

*“The glass looks like clear plastic wrap”*

A change of light direction at a boundary between materials. Thickness and refractive index affect the visible distortion.

> Check the glass thickness and index of refraction. Use transmission and restrained refraction where supported, then place a straight line behind the object to check distortion.

[Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/)

### Emission

*“The neon sign is bright but the wall is dark”*

An emissive material appears to give off light. Lighting nearby surfaces depends on the renderer and lighting setup.

> Set the sign’s emission, then check whether it lights nearby geometry. Use supported indirect lighting or a matched local light for the spill and keep the lettering legible.

[Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html) · [Global illumination](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/introduction_to_global_illumination.html)

### Normal map

*“The bricks look painted flat”*

A texture that changes the direction used for shading fine detail while leaving the actual outline alone.

> Use a normal map for shallow surface relief. Check texture import settings and tangent orientation under a moving side light so raised details do not look dented.

[Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html) · [Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html)

### Displacement

*“The rock still has a smooth outline”*

Displacement moves surface points so relief can change the silhouette when there is enough geometry.

> Use geometry or displacement for large silhouette changes and a normal map for fine detail. Check the outline, shadow and collision shape at gameplay distance.

[Your first 3D shader](https://docs.godotengine.org/en/stable/tutorials/shaders/your_first_shader/your_first_3d_shader.html) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Shader

*“I need a custom surface effect”*

A small rendering program that can position vertices, shade surfaces or process pixels.

> Isolate this effect in a shader with named controls for intensity, scale and speed. Test it on the target renderer, including a lower-cost fallback if needed.

[Your first 3D shader](https://docs.godotengine.org/en/stable/tutorials/shaders/your_first_shader/your_first_3d_shader.html)

### Image-based lighting (IBL)

*“The model feels disconnected from its surroundings”*

An environment image supplies light or reflection information from different directions.

> Use image-based lighting from an environment that matches the scene. Align its brightest direction with the key light and check the result on a matte and a polished sphere.

[Environment and post-processing](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html) · [Reflection probes](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/reflection_probes.html)

### Ray tracing

*“I need accurate reflections of moving things”*

A family of techniques that follow rays through scene geometry to determine visibility, reflections or lighting.

> Compare ray-traced reflections with the current method on supported hardware. Test moving and off-screen objects, report frame time and preserve a fallback for other devices.

[Hardware ray tracing](https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-ray-tracing-in-unreal-engine)

### Path tracing

*“I want a reference for realistic lighting”*

A rendering technique that estimates light transport by sampling paths through the scene. More samples generally reduce noise.

> If a path tracer is available, render a converged reference from the gameplay camera. Compare bounce light, shadows and reflections with the real-time version and target the most visible mismatch.

[Path tracer](https://dev.epicgames.com/documentation/en-us/unreal-engine/path-tracer-in-unreal-engine)

### Subsurface scattering (SSS)

*“The skin looks like hard plastic”*

Light enters a material, scatters inside it and exits nearby. The effect helps convey skin, wax and other translucent materials.

> Check scale and material settings before adding subtle subsurface scattering to skin. Compare thin backlit areas with thicker regions, preserving surface detail without a waxy glow.

[Subsurface shading model](https://dev.epicgames.com/documentation/unreal-engine/subsurface-shading-model-in-unreal-engine?lang=en-US)

## Models & textures

### Mesh

*“What is the actual 3D shape made of?”*

The surface geometry of a model, built from points connected into faces. A complete model can contain several meshes, materials and a skeleton.

> Inspect the imported meshes in wireframe and shaded views. Identify which parts define the silhouette, which share geometry and which details come from textures.

[Meshes in glTF](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_009_Meshes.html) · [Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html)

### Vertex, edge & face

*“I need names for the parts of a mesh”*

A vertex is a point, an edge joins points and a face spans a boundary. Renderers commonly draw faces as triangles.

> Inspect the vertices, edges and faces at the damaged area. Repair unintended gaps or duplicate faces while preserving sharp boundaries, UV seams and the silhouette.

[Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html) · [Meshes in glTF](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_009_Meshes.html)

### Topology & edge flow

*“The elbow collapses when it bends”*

Topology describes which vertices connect. The paths formed by connected edges affect how a surface deforms.

> Inspect edge flow around the joint in a bent pose. Adjust supporting edge loops and skin weights only where the shape collapses, then compare the full range of motion.

[Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html) · [Vertex skinning](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_020_Skins.html)

### Surface normals

*“One side of the model looks inside out”*

A normal points perpendicular to a surface or gives a smoothed shading direction. Face winding also affects which side is visible.

> Inspect face winding, backface culling and vertex normals. Correct inverted faces and verify the result with a single-sided material and a rotating light.

[Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Hard and smooth shading

*“The sphere looks faceted”*

Hard shading keeps face directions separate. Smooth shading blends normal directions between vertices.

> Check the silhouette first. Smooth the normals on curved areas, preserve deliberate hard edges and add geometry only where the actual outline looks angular.

[Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html)

### UV mapping

*“The texture stretches over the model”*

UV coordinates specify how points on a 3D surface line up with a flat image.

> Apply a checker texture to inspect the UV map. Re-unwrap stretched regions, then check that squares remain consistent around curves and joints.

[UV operators](https://docs.blender.org/manual/en/5.0/modeling/meshes/editing/uv.html) · [Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html)

### UV seams & islands

*“There are visible lines in the texture”*

Seams are cuts in the flattened surface. Each connected patch of flattened faces is a UV island.

> Move visible UV seams away from focal areas where possible. Check island padding, neighboring colors and normal continuity at several viewing distances.

[UV operators](https://docs.blender.org/manual/en/5.0/modeling/meshes/editing/uv.html) · [Textures](https://learnopengl.com/Getting-started/Textures)

### Texel density

*“One prop is much blurrier than the rest”*

The number of texture pixels allocated to a unit of surface length on a model.

> Compare texel density with a checkerboard at the same world scale. Rebalance UV island sizes for similarly important surfaces and reserve extra resolution for close-ups.

[UV operators](https://docs.blender.org/manual/en/5.0/modeling/meshes/editing/uv.html) · [Textures](https://learnopengl.com/Getting-started/Textures)

### Pivot / origin

*“The door rotates around its middle”*

The point used as a reference for transformations such as rotation and scaling.

> Move the door’s pivot to its hinge or use a parent at the hinge. Preserve the starting world position and test the full swing with its collider.

[Meshes in glTF](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_009_Meshes.html) · [Blockout](https://book.leveldesignbook.com/process/blockout)

### Local and world transforms

*“The asset imports sideways or huge”*

A local transform is relative to a parent. Combining parent transforms determines the final world position, orientation and scale.

> Check export units, axis conventions, parent transforms and scale against a known-size object. Reimport and compare the render mesh, skeleton and collider.

[Meshes in glTF](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_009_Meshes.html) · [Retargeting 3D skeletons](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html)

### glTF / GLB

*“Which file carries my model into a game?”*

glTF describes scenes, meshes, materials and animation. GLB is its binary container and can bundle resources into a single file.

> If the engine supports glTF, export a test GLB with the required textures and animations. Reopen it in a clean scene and verify scale, material channels, skeleton and clips.

[Meshes in glTF](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_009_Meshes.html) · [Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/) · [Vertex skinning](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_020_Skins.html)

### Mipmaps

*“Textures sparkle in the distance”*

Successively smaller versions of a texture that help match its resolution to its on-screen size.

> Check mipmap generation and filtering on the shimmering texture. Compare the same camera path at a distance and close up before changing source resolution.

[Textures](https://learnopengl.com/Getting-started/Textures) · [3D antialiasing](https://docs.godotengine.org/en/stable/tutorials/3d/3d_antialiasing.html)

### Texture atlas

*“Tiny props use lots of separate images”*

A larger texture that contains several images. Each piece of geometry samples its assigned region.

> Check whether compatible props can share a texture atlas and material. Pad the borders for smaller mip levels and measure draw calls before and after.

[Textures](https://learnopengl.com/Getting-started/Textures) · [Optimizing 3D performance](https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html)

### Tangent space

*“Bumps flip direction across a seam”*

A coordinate frame tied to the surface and UV directions. It lets normal-map detail follow a curved model.

> Check that the baker and renderer use matching tangent space and normal-map conventions. Inspect mirrored UVs under a rotating light for inverted relief.

[Building geometry with SurfaceTool](https://docs.godotengine.org/en/stable/tutorials/3d/procedural_geometry/surfacetool.html) · [Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html)

### Lightmap UVs / UV2

*“Baked shadows appear on the wrong wall”*

A separate UV layout can give each surface a unique area for baked lighting, even when the color texture repeats.

> Inspect the UV channel used for lightmaps. Separate unintended overlaps and add padding between islands at the actual bake resolution, then rebake and compare seams.

[Using UV channels with static meshes](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-uv-channels-with-static-meshes-in-unreal-engine) · [Lightmap global illumination](https://docs.godotengine.org/en/stable/tutorials/3d/global_illumination/using_lightmap_gi.html)

### Packed texture channels (ORM)

*“My imported prop is suddenly dark and metallic”*

In a common ORM map, red stores occlusion, green roughness and blue metallic data. Other formats use different channel orders.

> Inspect each packed texture channel against the source convention. Route occlusion, roughness and metalness to the correct inputs as linear data and check if smoothness needs inversion.

[Standard Material 3D](https://docs.godotengine.org/en/stable/tutorials/3d/standard_material_3d.html) · [Physically based rendering in glTF](https://www.khronos.org/gltf/pbr/)

## Rigging & animation

### Inverse kinematics (IK)

*“The feet float above stairs”*

A solver works backward from a target, adjusting a chain of bones to put a foot or hand in place.

> Use foot IK during planted steps on uneven ground. Match each foot to the surface, limit hip correction and blend out in the air. Check stairs, slopes and flat ground.

[Inverse kinematics](https://docs.godotengine.org/en/stable/classes/class_skeletonik3d.html)

### Skinning & bone weights

*“The sleeve stretches when the arm lifts”*

Skinning connects mesh vertices to bones. Weights specify how strongly each bone influences a vertex.

> Inspect bone weights around the shoulder and sleeve. Remove accidental influences, normalize the weights and test raised, lowered and twisted arm poses.

[Vertex skinning](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_020_Skins.html)

### Skeleton / rig

*“How do I make the model poseable?”*

A skeleton is a hierarchy of joints or bones. A rig adds controls and constraints for posing them.

> Build or inspect the character rig. Check joint placement and hierarchy against the model, then test a squat, a reach and a turn before making full animations.

[Vertex skinning](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_020_Skins.html) · [Retargeting 3D skeletons](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html)

### Forward kinematics (FK)

*“I want the sword to follow the arm in an arc”*

In FK, rotating a parent joint carries the rest of the chain along with it.

> Use forward kinematics for the free arm swing. Start the rotation at the shoulder, let the elbow and wrist follow and check the weapon tip’s arc.

[Vertex skinning](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_020_Skins.html) · [Inverse kinematics](https://docs.godotengine.org/en/stable/classes/class_skeletonik3d.html)

### Root motion

*“The feet slide during a walk cycle”*

Movement authored into an animation’s root can drive the character through the world. A mismatch with controller speed can cause sliding.

> Compare root motion with controller velocity and stride length. Give movement one source of truth and verify the planted foot stays still in world space through walk and run transitions.

[Animation trees](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)

### Blend space

*“Walking snaps straight into running”*

A blend space mixes animation clips according to inputs such as speed or direction.

> Create a locomotion blend space driven by actual speed and direction. Match footfall phases and scrub slowly through walk, jog, run and diagonal movement.

[Animation trees](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)

### Animation state machine

*“Attacking interrupts the wrong animation”*

Named animation states and rules determine which clip can play next and when.

> Map idle, locomotion, attack and recovery into a state machine. Define interruption rules, then test rapid input and landing during an action for stuck states.

[Animation trees](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)

### Keyframes & easing

*“The motion looks robotic”*

Keyframes set values at specific times. Easing controls the speed of change between them.

> Inspect the animation curves. Adjust keyframe spacing and easing so the motion builds speed, reaches a clear action pose and settles without unwanted drift.

[Introduction to animation](https://docs.godotengine.org/en/stable/tutorials/animation/introduction.html)

### Animation retargeting

*“A borrowed walk cycle twists my model”*

Retargeting adapts animation from one skeleton to a different skeleton.

> Retarget the clip by mapping corresponding bones and aligning rest poses. Check shoulder orientation, foot contact and stride length on the receiving character.

[Retargeting 3D skeletons](https://docs.godotengine.org/en/stable/tutorials/assets_pipeline/retargeting_3d_skeletons.html)

### Morph targets / blend shapes

*“I want expressive facial movement”*

Weighted changes to vertex positions let the same mesh form different shapes.

> Use facial blend shapes for blinks and expressions. Test combined weights at extremes and keep eyelids clear of the eyes.

[Morph targets](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_018_MorphTargets.html)

## Camera & effects

### Field of view (FOV)

*“The camera feels too zoomed in”*

The angle visible through a perspective camera. A larger angle shows more of the scene from the same spot.

> Tune the field of view at a fixed camera position. Specify the horizontal or vertical axis, compare two aspect ratios and check edge distortion before moving the camera.

[Camera projection](https://docs.godotengine.org/en/stable/classes/class_camera3d.html)

### Orthographic projection

*“I want a board game view without perspective”*

Objects keep the same projected size at different depths. An angled orthographic camera can create an isometric view.

> Try an orthographic camera for the board. Set its angle and size to keep tiles readable, then check picking and framing at the edges of the map.

[Camera projection](https://docs.godotengine.org/en/stable/classes/class_camera3d.html)

### Camera collision / spring arm

*“The camera goes through walls”*

A collision-aware camera arm shortens when an obstacle comes between the subject and its intended camera position.

> Add a spring arm or swept camera collision check. Exclude the player, move inward before crossing walls and ease back out after leaving tight spaces.

[Spring arms](https://docs.godotengine.org/en/stable/classes/class_springarm3d.html)

### Camera dead zone

*“The camera follows every little twitch”*

A region where the subject can move without immediately shifting the camera.

> Give the camera a small dead zone and smooth follow outside it. Keep the player readable during quick reversals and short jumps without introducing persistent lag.

[Camera tracking](https://docs.godotengine.org/en/stable/classes/class_camera2d.html)

### Clipping planes

*“Nearby objects disappear when I approach”*

The near and far planes bound the depth range the camera can draw.

> Check camera clipping planes against the scene scale. Keep required near objects visible and avoid an unnecessarily large depth range. Recheck distant surfaces for flicker.

[Camera projection](https://docs.godotengine.org/en/stable/classes/class_camera3d.html) · [Depth testing](https://learnopengl.com/Advanced-OpenGL/Depth-testing)

### Z-fighting

*“Overlapping surfaces flicker”*

Two surfaces compete for the same depth value on screen, so different fragments win as the view moves.

> Locate coplanar or duplicate surfaces causing Z-fighting. Remove unintended overlap or use a proper decal, then test near and far camera positions.

[Depth testing](https://learnopengl.com/Advanced-OpenGL/Depth-testing) · [Camera projection](https://docs.godotengine.org/en/stable/classes/class_camera3d.html)

### Depth of field (DOF)

*“I want the background out of focus”*

A lens effect keeps a chosen range of distances sharp and blurs other depths.

> Use restrained depth of field for close-ups. Track the subject’s focus distance and verify important targets and interface text stay sharp during gameplay.

[Environment and post-processing](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html)

### Bloom / glow

*“The lights bleed into everything”*

A post-process spreads bright image regions into their surroundings.

> Tune exposure before bloom. Reduce glow around ordinary surfaces and preserve a readable bright core on lights. Compare a dark scene and daylight.

[Environment and post-processing](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html)

### Exposure & tone mapping

*“The sky is white and shadows are crushed”*

Exposure sets overall brightness. Tone mapping compresses a wide range of brightness into what a display can show.

> Check exposure and tone mapping using the same indoor and outdoor views. Recover important bright and dark details, then test the transition for distracting brightness changes.

[Environment and post-processing](https://docs.godotengine.org/en/stable/tutorials/3d/environment_and_post_processing.html)

### Particle emitter

*“I need a puff of dust when landing”*

An emitter creates many small moving elements with controlled lifetimes and initial motion.

> Trigger a short particle burst at the contact point. Scale dust count and speed with landing force, fade it quickly and check repeated landings for visual clutter.

[3D particles](https://docs.godotengine.org/en/stable/tutorials/3d/particles/index.html)

### Color grading

*“The scene colors feel inconsistent”*

A finishing pass that shapes color and contrast across shadows, middle tones and highlights.

> Set lighting and exposure first. Then grade a representative bright and dark view together, preserving skin tones, readable gameplay cues and intentional UI colors.

[Color grading and the filmic tonemapper](https://dev.epicgames.com/documentation/en-us/unreal-engine/color-grading-and-the-filmic-tonemapper-in-unreal-engine)

## Movement & combat

### Coyote time

*“I press jump just after leaving a ledge and fall”*

A short grace period lets a jump count just after ground contact ends.

> Add tunable coyote time after walking off an edge. Consume it once and cancel it on a deliberate jump. Test presses just before and after the grace window.

[Behind the Code](https://gmtk.itch.io/platformer-toolkit/devlog/395523/behind-the-code) · [Input buffering and coyote time](https://tooster.itch.io/chapter-01/devlog/560384/input-buffering-coyote-time)

### Input buffering

*“Jump does nothing just before I land”*

A recent input is held briefly until the action becomes legal.

> Buffer a jump pressed shortly before landing. Consume it once on contact and expire stale inputs. Test early taps, held buttons and a normal grounded jump.

[Input buffering and coyote time](https://tooster.itch.io/chapter-01/devlog/560384/input-buffering-coyote-time)

### Variable jump height

*“Every jump goes the same height”*

A short tap produces a lower jump than holding the button.

> Implement variable jump height with an early-release cutoff during ascent. Preserve the full jump arc and compare taps, partial holds and full holds.

[Behind the Code](https://gmtk.itch.io/platformer-toolkit/devlog/395523/behind-the-code)

### Acceleration & deceleration

*“The player feels like they’re skating on ice”*

Acceleration controls how quickly speed builds. Deceleration controls how quickly movement slows.

> Tune ground acceleration, stopping distance and reversal separately from air control. Measure time to full speed and distance after release before and after.

[Behind the Code](https://gmtk.itch.io/platformer-toolkit/devlog/395523/behind-the-code)

### Collider / collision shape

*“The character hovers or catches on doorways”*

A simplified shape used for physical contact. Its bounds can differ from the visible model.

> Show the collision shape over the mesh. Check the foot offset, width and step clearance, then test the narrowest doorway and a slope before altering the art.

[Physics introduction](https://docs.godotengine.org/en/stable/tutorials/physics/physics_introduction.html)

### Rigid body

*“Crates move through each other”*

A physics body whose shape stays fixed while forces and impacts change its movement.

> Use suitable rigid bodies and simple collision shapes for movable props. Check mass, friction and bounce with a drop test, a push and a small stack.

[Physics introduction](https://docs.godotengine.org/en/stable/tutorials/physics/physics_introduction.html)

### Continuous collision detection (CCD)

*“Fast projectiles pass through thin walls”*

A collision method that checks motion between simulation steps to reduce tunneling.

> Reproduce tunneling with the fastest projectile and thinnest wall. Try continuous collision detection or a swept shape for affected objects. Compare missed hits and physics cost.

[Rigid body collision detection](https://docs.godotengine.org/en/stable/classes/class_rigidbody2d.html) · [Ray-casting](https://docs.godotengine.org/en/stable/tutorials/physics/ray-casting.html)

### Raycast / shape cast

*“I need to tell what the player is pointing at”*

A ray checks along a line. A shape cast sweeps a volume, useful when thickness matters.

> Cast from the intended aim point with a collision mask that excludes the player. Check the first valid hit, an obstructed target and a miss. Use a shape cast if the projectile has width.

[Ray-casting](https://docs.godotengine.org/en/stable/tutorials/physics/ray-casting.html)

### Hitbox & hurtbox

*“The sword hits before it touches me”*

In combat terminology the hitbox is the attacking region and the hurtbox is the region that can receive damage.

> Draw hitboxes and hurtboxes over the animation. Align damage with the visible strike and verify a single swing cannot hit the same target twice unless designed to.

[Combat systems and fighting games](https://andrewallbright.com/competitive-fighting-games-as-framework-of-game-combat-system/) · [Physics introduction](https://docs.godotengine.org/en/stable/tutorials/physics/physics_introduction.html)

### Startup, active & recovery frames

*“Enemies attack without warning”*

Startup precedes a hit, active frames allow contact, and recovery restricts the next action afterward.

> Give the enemy a readable wind-up, align active frames with weapon contact and leave a clear recovery window. Check that a player can recognize and respond to the telegraph.

[Combat systems and fighting games](https://andrewallbright.com/competitive-fighting-games-as-framework-of-game-combat-system/)

### Hitstop

*“Attacks have no weight”*

A tiny pause on impact gives a player time to register a hit.

> Try brief hitstop on confirmed heavy hits. Keep it local where possible, preserve buffered input and compare the impact and responsiveness with hitstop disabled.

[Thinking About Hitstop](https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/) · [Input buffering and coyote time](https://tooster.itch.io/chapter-01/devlog/560384/input-buffering-coyote-time)

### Invulnerability frames

*“I take damage every instant I touch an enemy”*

A limited interval during which selected damage sources cannot hurt a character.

> Define a short, visible invulnerability window after damage. Test sustained contact, a second enemy and a hit just after the window expires.

[Combat systems and fighting games](https://andrewallbright.com/competitive-fighting-games-as-framework-of-game-combat-system/)

## Worlds & 2D

### Blockout / graybox

*“I want to test the level before making art”*

A playable layout made with simple temporary shapes.

> Build a graybox at player scale. Test jump distances, routes, door widths and sightlines with the actual movement controller before producing finished art.

[Blockout](https://book.leveldesignbook.com/process/blockout)

### Navigation mesh (navmesh)

*“Enemies get stuck finding a path”*

A simplified surface marking walkable areas for route planning.

> Visualize the navigation mesh and planned path. Check agent radius, slopes, doorways and unreachable destinations. Separate pathfinding errors from local movement issues.

[3D navigation](https://docs.godotengine.org/en/stable/tutorials/navigation/navigation_introduction_3d.html)

### Core gameplay loop

*“I have a game idea but it gets boring”*

The recurring sequence of actions and decisions that drives play.

> Describe the core gameplay loop in one sentence. Build the shortest playable version, then observe what changes the player’s decision on the second and third repetition.

[How to find your core game loop](https://unity.com/blog/find-your-core-game-loop)

### Tilemap & tileset

*“I want to paint a 2D level from reusable pieces”*

A tileset holds reusable art and properties. A tilemap arranges those pieces on a grid.

> Separate decorative and collidable tilemap layers. Build a small test room and verify joins, corner collisions and editing with the shared tileset.

[Using tilemaps](https://docs.godotengine.org/en/stable/tutorials/2d/using_tilemaps.html)

### Sprite sheet

*“The character jumps around between animation frames”*

A single image packs multiple sprite frames, each shown through its own region.

> Check the sprite sheet’s frame boundaries, padding and anchor point. Align the planted foot across frames and preview the loop over a stationary grid.

[2D sprite animation](https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html) · [Textures](https://learnopengl.com/Getting-started/Textures)

### Parallax scrolling

*“The 2D background feels flat”*

Layers that move at different speeds relative to the camera create a sense of distance.

> Split the scenery into foreground, middle and distant parallax layers. Move distant layers more slowly and check both travel directions for seams and distracting motion.

[2D parallax](https://docs.godotengine.org/en/stable/tutorials/2d/2d_parallax.html)

## Game performance

### Frame time & frame pacing

*“The game stutters even at a high FPS”*

Frame time is how long one frame takes. Uneven intervals can feel choppy even at a high average rate.

> Record frame times on a repeatable route. Identify the slowest spikes, compare CPU and GPU timings and report typical and 95th-percentile frame times before and after.

[The profiler](https://docs.godotengine.org/en/stable/tutorials/scripting/debug/the_profiler.html) · [Fix Your Timestep!](https://www.gafferongames.com/post/fix_your_timestep/)

### Fixed timestep

*“The game runs faster on a better computer”*

Simulation updates use a consistent time interval while rendering can run at another rate.

> Separate the physics timestep from rendering. Run the same input sequence at several frame caps and compare travel distance, jump height and collision behavior.

[Fix Your Timestep!](https://www.gafferongames.com/post/fix_your_timestep/) · [Physics interpolation](https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html)

### Physics interpolation

*“Moving bodies jitter between updates”*

Rendering blends known physics poses to smooth movement between simulation ticks.

> Check whether physics interpolation removes visible jitter. Update the camera consistently, reset interpolation after teleports and check for added input delay.

[Physics interpolation](https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html)

### Level of detail (LOD)

*“Faraway models are slowing the game down”*

A renderer can display simpler versions of a mesh when it covers fewer pixels.

> Prepare LODs that preserve the silhouette. Compare triangle counts and frame time along a fixed camera path, then tune transitions to reduce visible popping.

[Mesh level of detail](https://docs.godotengine.org/en/stable/tutorials/3d/mesh_lod.html)

### Frustum culling

*“Off-camera objects still cost time to draw”*

The renderer skips objects whose bounds are outside the camera’s visible volume.

> Inspect frustum culling and oversized bounds. Confirm objects outside the view stop drawing while animated parts remain visible near the frame edges.

[Optimizing 3D performance](https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html)

### Occlusion culling

*“Rooms behind solid walls are still rendered”*

A visibility check skips geometry hidden behind other surfaces.

> Test occlusion culling in an enclosed route. Compare rendering cost with it disabled and check doors and moving objects for incorrect disappearances.

[Occlusion culling](https://docs.godotengine.org/en/stable/tutorials/3d/occlusion_culling.html) · [Optimizing 3D performance](https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html)

### Draw calls

*“A lot of small props make the game slow”*

Commands that submit geometry for rendering. Many small submissions can consume significant CPU time.

> Measure draw calls and CPU render time in the busiest view. Find repeated meshes and material switches, then batch compatible objects only where profiling shows a gain.

[MultiMesh optimization](https://docs.godotengine.org/en/stable/tutorials/performance/using_multimesh.html) · [Optimizing 3D performance](https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html)

### GPU instancing

*“I want thousands of trees or blades of grass”*

Repeated copies of a mesh share rendering work while using individual transforms and other values.

> Try GPU instancing for repeated vegetation. Group instances spatially for culling and compare draw calls, frame time and visible variation.

[MultiMesh optimization](https://docs.godotengine.org/en/stable/tutorials/performance/using_multimesh.html)

### Overdraw

*“Smoke and transparent effects tank the frame rate”*

A pixel may be shaded several times when layers overlap, especially translucent ones.

> Inspect overdraw in the heaviest effect. Reduce overlapping transparent area and unnecessary particles, then compare GPU frame time and the visual result at the same resolution.

[Optimizing 3D performance](https://docs.godotengine.org/en/stable/tutorials/performance/optimizing_3d_performance.html) · [3D particles](https://docs.godotengine.org/en/stable/tutorials/3d/particles/index.html)

### Anti-aliasing (AA)

*“Diagonal edges look like stairs”*

Methods for reducing jagged edges and flicker caused by limited image sampling.

> Compare supported anti-aliasing modes at the same render resolution. Check diagonal edges, fine railings and moving foliage for shimmer, blur and ghosting, then report GPU cost.

[3D antialiasing](https://docs.godotengine.org/en/stable/tutorials/3d/3d_antialiasing.html)

### Temporal anti-aliasing (TAA)

*“Moving objects leave ghost trails”*

Temporal methods reuse data from earlier frames to smooth edges. Old samples can leave trails when movement is misrepresented.

> Reproduce the ghosting in motion. Compare with temporal anti-aliasing disabled, inspect motion vectors where available and tune history rejection before adding sharpening.

[3D antialiasing](https://docs.godotengine.org/en/stable/tutorials/3d/3d_antialiasing.html)

## Websites & UX

### Visual hierarchy

*“Everything on the page shouts at me”*

Size, contrast, weight and placement help people see what matters first.

> Identify the most important information and action for this page. Rebuild the visual hierarchy so each is obvious at a glance. Check the result at full size and as a thumbnail.

[Designing delightful frontends with GPT-5.4](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) · [60+ Signs of AI Slop in UI Design](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design)

### Call to action (CTA)

*“People don’t know what to click”*

A label or control that invites a specific next step.

> Make the primary call to action describe the actual outcome. Reduce competing buttons, then verify the action reaches the promised result on mobile and desktop.

[10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Designing delightful frontends with GPT-5.4](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4)

### Type scale

*“The fonts look random”*

A small set of text sizes and line heights applied consistently to equivalent roles.

> Use a coherent type scale for headings, body, captions and controls. Check long headings, comfortable line lengths and zoom before deciding which sizes to keep.

[Typography](https://web.dev/learn/design/typography) · [How to Meet WCAG](https://www.w3.org/WAI/WCAG22/quickref/)

### Spacing scale

*“The layout looks slightly off everywhere”*

A reusable set of spacing values for margins, padding and gaps.

> Apply a consistent spacing scale. Keep labels near their fields, separate unrelated groups and align repeated content to shared edges. Compare narrow and wide screenshots.

[Designing delightful frontends with GPT-5.4](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) · [60+ Signs of AI Slop in UI Design](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design)

### Responsive breakpoint

*“It looks good on desktop but breaks on my phone”*

A width or other condition at which a layout rule changes to suit the available space.

> Resize continuously to find where content stops fitting. Add a responsive breakpoint there and test just above and below it with long real text and enlarged fonts.

[Responsive web design basics](https://web.dev/articles/responsive-web-design-basics)

### Affordance & signifier

*“People can’t tell what’s clickable”*

An affordance is an available action. A signifier is the visible cue that suggests it.

> Make interactive controls look actionable and distinguish static labels. Verify clear hover, focus, pressed and disabled feedback for mouse, touch and keyboard users.

[10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)

### Empty state

*“A new account just shows a blank page”*

The view shown when there is no content yet. No search matches and no saved items often need different wording.

> Design separate first-use and no-results states. Explain why the view is empty and offer a relevant next step, such as creating an item or clearing a filter.

[10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)

### Focus management

*“Tab gets lost when I open a popup”*

The interface determines where keyboard input goes as controls appear or disappear.

> Set an appropriate initial focus in the modal. Keep Tab and Shift+Tab inside it, support Escape and return focus to a sensible control on close. Check the visible focus ring.

[Modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) · [How to Meet WCAG](https://www.w3.org/WAI/WCAG22/quickref/)

### Semantic HTML

*“It works only with a mouse”*

Native elements convey meaning and often include built-in keyboard behavior.

> Use native buttons for actions, links for navigation and associated labels for form controls. Check accessible names, keyboard activation and heading order.

[Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/) · [How to Meet WCAG](https://www.w3.org/WAI/WCAG22/quickref/)

### Contrast ratio

*“The gray text is hard to read”*

A measure of relative brightness between foreground and background.

> Measure text and control contrast against actual backgrounds in each state. Fix failures against the applicable WCAG criteria and keep meaning visible without relying on color alone.

[How to Meet WCAG](https://www.w3.org/WAI/WCAG22/quickref/) · [Easy Checks](https://www.w3.org/WAI/test-evaluate/easy-checks/)

### Cumulative Layout Shift (CLS)

*“The page jumps while loading”*

A metric for unexpected movement of visible elements over time.

> Record layout shifts on a slow load. Reserve space for images and late content, check font changes and verify controls stay put while a user tries to click.

[Web Vitals](https://web.dev/articles/vitals)

### Largest Contentful Paint (LCP)

*“The main image takes forever to appear”*

The time until the largest eligible visible content element renders in the viewport.

> Identify the actual LCP element in a representative load. Check when its resources start loading and what delays rendering, then repeat the same measurement after the fix.

[Web Vitals](https://web.dev/articles/vitals)

### Interaction to Next Paint (INP)

*“Buttons feel slow even after the page loads”*

A responsiveness metric based on interaction delays through the next paint across a visit.

> Profile a slow tap or keystroke. Separate waiting, handler work and rendering delay. Remove unnecessary work and compare the same interaction under the same conditions.

[Web Vitals](https://web.dev/articles/vitals)

## Code & data

### API contract

*“The frontend and backend expect different things”*

The agreed request, response and error formats exchanged between components.

> Document the API contract with one real request, success response and error response using synthetic data. Align both sides and add a check for shape or status changes.

[Web API design best practices](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design) · [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### Persistence

*“My changes disappear after refresh”*

Keeping data beyond the current view or session. The intended lifetime and storage location matter.

> Define what should survive a reload, restart or sign-in. Verify persistence by saving a test item and reopening it. If the write fails, keep the draft and show a recovery action.

[Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) · [10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)

### Idempotency

*“A double click creates two orders”*

Repeating the same operation leaves the intended state equivalent to performing it once.

> For retryable writes, use an idempotency key or equivalent server-side duplicate protection. Test a rapid double-click and a retry after a delayed response using disposable data.

[Web API design best practices](https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design)

### Race condition

*“Old search results replace newer ones”*

The result depends on which overlapping operation finishes first.

> Force two searches to finish in reverse order. Cancel obsolete requests or ignore stale results and verify that the newest query always wins, including after clearing the field.

[Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### Debouncing

*“Search sends a request on every keypress”*

Several rapid events are combined into one action after a short pause.

> Debounce the expensive search request while keeping text entry immediate. Handle stale responses, clearing and Enter, then count calls during a typing burst.

[Debounce](https://developer.mozilla.org/en-US/docs/Glossary/Debounce) · [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### Cache invalidation

*“The page shows old data after I edit it”*

A cached copy needs to be expired, replaced or refreshed when its source changes.

> Trace which cached copy is stale after an edit. Invalidate or update just the affected entries and verify the list, detail view and next visit agree.

[Cache-Aside pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside)

### Database transaction

*“Half the changes saved and half failed”*

Related database operations can succeed or roll back as one unit.

> Wrap the dependent database writes in a transaction where supported. Simulate a failure between steps in a test database and confirm no partial changes remain.

[Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)

### Authentication & authorization

*“Signing in shouldn’t mean I can edit everything”*

Authentication establishes identity. Authorization decides what that identity may do.

> Document the allowed actions by role. Enforce them on the trusted service and add automated permission checks with synthetic accounts, including a signed-out case.

[Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

### Graceful degradation

*“One unavailable service breaks the whole app”*

A feature fails in a controlled way so unaffected tasks remain usable.

> Simulate the optional service being unavailable. Preserve the user’s work, explain which feature is offline, offer a retry and confirm unrelated tasks still work.

[10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### Mock data & test doubles

*“It looks finished but the numbers are fake”*

A mock or stub stands in for a real dependency during development or testing.

> Trace the displayed values to their source. Label demo data clearly, replace unintended placeholders with the real integration where authorized and verify the empty and failure paths.

[The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) · [Responsible use of Copilot agents](https://docs.github.com/en/copilot/responsible-use/copilot-coding-agent)

### Minimal reproduction

*“The bug happens only sometimes”*

The smallest set of inputs and steps that still demonstrates a failure.

> Reduce the bug to the smallest repeatable case. Record environment, initial state, steps, expected result and actual result. Keep that case for the final verification.

[Agentic manual testing](https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/) · [Red/green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/)

### Regression test

*“Every fix breaks something that used to work”*

A repeatable check that protects a previously working behavior.

> Turn the reported failure into a regression test. Confirm it fails for the intended reason, apply the smallest fix, then rerun it and the closest neighboring checks.

[Red/green TDD](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/) · [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)

### Integration test

*“The parts pass but they don’t work together”*

A check that real components exchange data correctly across a boundary.

> Add an integration test across the failing boundary using realistic but disposable input. Verify both the returned result and the resulting stored state, including a failure case.

[The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)

### End-to-end test (E2E)

*“I need proof the whole thing works”*

A test that follows a user through a complete task and checks the final outcome.

> Run the main journey from a clean start using the real interface and test data. Confirm the final effect, reload when relevant and capture evidence of the result or the first failing step.

[Best practices](https://playwright.dev/docs/best-practices) · [Agentic manual testing](https://simonwillison.net/guides/agentic-engineering-patterns/agentic-manual-testing/) · [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)

### Refactoring

*“The code is a tangled mess”*

Changing internal structure while preserving observable behavior.

> Cover the current behavior with targeted tests. Refactor the most confusing duplication or responsibility boundary in small steps, then compare behavior and public interfaces.

[Agentic Code Review](https://addyo.substack.com/p/agentic-code-review) · [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)
