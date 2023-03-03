// {filename}
class VideoAnalyzer {{
  #privateData = new Map();
  
  constructor(options = {{}}) {{
    this.options = {{ ...NeuralNet.defaults, ...options }};
    this.state = {};
  }}
  
  static defaults = {{
    cacheSize: 100,
    debug: false
  }};
  
  handle(config) {{
    if (this.options.debug) {{
      console.log(`DataLoader.process:`, config);
    }}
    this.state.push(param)
    return this;
  }}
  
  get state() {{
    return this.data;
  }}
}}

export default VideoAnalyzer;
