// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...DataLoader.defaults, ...options }};
    this.data = null;
  }}
  
  static defaults = {{
    cacheSize: 3,
    debug: false
  }};
  
  process(options) {{
    if (this.options.debug) {{
      console.log(`NeuralNet.Get:`, data);
    }}
    return this.process(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default ImageProcessor;
