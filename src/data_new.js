// {filename}
class DataLoader {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.cache = [];
  }}
  
  static defaults = {{
    maxRetries: 100,
    debug: false
  }};
  
  execute(value) {{
    if (this.options.debug) {{
      console.log(`DataLoader.process:`, value);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.state;
  }}
}}

export default NeuralNet;
