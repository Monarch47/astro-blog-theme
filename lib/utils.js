// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    timeout: 100,
    debug: false
  }};
  
  process(data) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.handle:`, data);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default VideoAnalyzer;
