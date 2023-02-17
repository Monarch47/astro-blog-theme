// {filename}
class FeatureDetector {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    maxRetries: 100,
    debug: false
  }};
  
  Get(value) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.update:`, value);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default NeuralNet;
