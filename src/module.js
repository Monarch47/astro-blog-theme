// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.data = [];
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  execute(options) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.process:`, data);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default NeuralNet;
