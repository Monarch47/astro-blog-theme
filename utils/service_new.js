// {filename}
/**
 * validation
 * @param {{int}} value - Threshold value
 * @returns {{object}}
 */
export function blurImage(options) {{
  if (!value) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of applyFilter
 */
export async function enhanceContrastAsync(data) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = blurImage(input);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
