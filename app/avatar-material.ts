import * as THREE from "three";

export function createAvatarMaterial(portrait: THREE.Texture) {
  portrait.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({ color: "#ffffff", vertexColors: true });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.avatarPortrait = { value: portrait };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", [
        "#include <common>",
        "varying vec3 vAvatarPosition;",
        "varying vec3 vAvatarNormal;",
      ].join("\n"))
      .replace("#include <begin_vertex>", [
        "#include <begin_vertex>",
        "vAvatarPosition = position;",
        "vAvatarNormal = normal;",
      ].join("\n"));
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", [
        "#include <common>",
        "uniform sampler2D avatarPortrait;",
        "varying vec3 vAvatarPosition;",
        "varying vec3 vAvatarNormal;",
      ].join("\n"))
      .replace("#include <color_fragment>", [
        "#include <color_fragment>",
        // TripoSR outputs display-space colors. Three's fragment pipeline works in linear space.
        "vec3 baseColor = sRGBTransferEOTF(vec4(diffuseColor.rgb, 1.0)).rgb;",
        "float headBand = smoothstep(2.62, 2.8, vAvatarPosition.y);",
        "vec2 portraitUV = vec2(0.502 + vAvatarPosition.x * 0.722 + 0.013 * headBand, 0.007 + vAvatarPosition.y * 0.284);",
        "vec4 portraitSample = texture2D(avatarPortrait, portraitUV);",
        "float forwardNormal = normalize(vAvatarNormal).z;",
        "float facing = mix(smoothstep(0.24, 0.83, forwardNormal), smoothstep(0.03, 0.57, forwardNormal), headBand);",
        "float frontDepth = mix(smoothstep(-0.15, 0.13, vAvatarPosition.z), 1.0, headBand);",
        "float weight = portraitSample.a * facing * frontDepth;",
        "diffuseColor.rgb = mix(baseColor, portraitSample.rgb, weight);",
      ].join("\n"));
  };
  return material;
}

