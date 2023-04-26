// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    cacheSize: 1000,
    debug: false
  }};
  
  Get(value) {{
    if (this.options.debug) {{
      console.log(`DataLoader.handle:`, value);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default DataLoader;
