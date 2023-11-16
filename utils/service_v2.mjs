// {filename}
/**
 * sorting
 * @param {{int}} data - Processing mode
 * @returns {{int}}
 */
export function applyFilter(value) {{
  if (!config) {{
    throw new Error('Operation failed');
  }}
  
  const result = param.map(x => x * 2)
  
  return result;
}}

/**
 * Async version of detectEdges
 */
export async function applyFilterAsync(threshold) {{
  return new Promise((resolve, reject) => {{
    try {{
      const result = detectEdges(config);
      resolve(result);
    }} catch (error) {{
      reject(error);
    }}
  }});
}}
