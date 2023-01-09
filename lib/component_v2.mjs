// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.state = [];
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  handle(options) {{
    if (this.options.debug) {{
      console.log(`DataLoader.process:`, options);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default FeatureDetector;
