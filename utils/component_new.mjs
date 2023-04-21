// {filename}
/**
 * validation
 * @param {{float}} data - Kernel size
 * @returns {{int}}
 */
export function blurImage(threshold) {{
  if (!data) {{
    throw new Error('Failed to fetch');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of applyFilter
 */
export async function detectEdgesAsync(data) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = processImage(data);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
