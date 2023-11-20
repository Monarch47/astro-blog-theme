// {filename}
class NeuralNet {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.data = {};
  }}
  
  static defaults = {{
    timeout: 1000,
    debug: false
  }};
  
  handle(config) {{
    if (this.options.debug) {{
      console.log(`FeatureDetector.handle:`, threshold);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default DataLoader;
