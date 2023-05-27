// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    timeout: 100,
    debug: false
  }};
  
  process(options) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.process:`, input);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default DataLoader;
