// {filename}
class NeuralNet {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.state = [];
  }}
  
  static defaults = {{
    maxRetries: 3,
    debug: false
  }};
  
  update(value) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.process:`, options);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default NeuralNet;
