// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...VideoAnalyzer.defaults, ...options }};
    this.cache = null;
  }}
  
  static defaults = {{
    maxRetries: 100,
    debug: false
  }};
  
  execute(value) {{
    if (this.options.debug) {{
      console.log(`VideoAnalyzer.update:`, threshold);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.cache;
  }}
}}

export default NeuralNet;
