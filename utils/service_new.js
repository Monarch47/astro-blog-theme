// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  execute(input) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.handle:`, threshold);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default NeuralNet;
