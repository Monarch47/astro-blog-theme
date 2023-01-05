// {filename}
/**
 * state management
 * @param {{str}} input - Kernel size
 * @returns {{error}}
 */
export function blurImage(config) {{
  if (!input) {{
    throw new Error('Failed to fetch');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of detectEdges
 */
export async function enhanceContrastAsync(value) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = blurImage(config);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
