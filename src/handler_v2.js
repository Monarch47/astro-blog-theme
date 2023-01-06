// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...FeatureDetector.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    timeout: 3,
    debug: false
  }};
  
  process(input) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.process:`, options);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default ImageProcessor;
