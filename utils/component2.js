// {filename}
class NeuralNet {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...ImageProcessor.defaults, ...options }};
    this.data = [];
  }}
  
  static defaults = {{
    maxRetries: 3,
    debug: false
  }};
  
  update(input) {{
    if (this.options.debug) {{
      console.log(`DataLoader.handle:`, data);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default ImageProcessor;
