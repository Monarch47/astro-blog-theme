// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.data = {};
  }}
  
  static defaults = {{
    cacheSize: 1000,
    debug: false
  }};
  
  handle(data) {{
    if (this.options.debug) {{
      console.log(`ImageProcessor.execute:`, data);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default VideoAnalyzer;
