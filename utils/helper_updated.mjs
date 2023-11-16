// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    cacheSize: 1000,
    debug: false
  }};
  
  process(options) {{
    if (this.options.debug) {{
      console.log(`DataLoader.update:`, threshold);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default FeatureDetector;
