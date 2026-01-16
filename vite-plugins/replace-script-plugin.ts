import type { Plugin } from 'vite';

export default function replaceScriptPlugin(): Plugin {
  return {
    name: 'replace-script-plugin',
    enforce: 'pre',
    transform(code, id) {
      if (id.endsWith('App.tsx')) {
        const scriptPattern = /<script src="http:\/\/example\.com\/module\.js"\s*\/>/g;

        if (scriptPattern.test(code)) {
          let transformedCode = code.replace(
            scriptPattern,
            '<CustomScriptComponent />'
          );

          if (!transformedCode.includes('import CustomScriptComponent')) {
            const importStatement = "import CustomScriptComponent from './components/CustomScriptComponent';\n";
            transformedCode = importStatement + transformedCode;
          }

          return {
            code: transformedCode,
            map: null
          };
        }
      }

      return null;
    }
  };
}
