// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.data = null;
  }}
  
  static defaults = {{
    maxRetries: 1000,
    debug: false
  }};
  
  handle(input) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.handle:`, options);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default ImageProcessor;
