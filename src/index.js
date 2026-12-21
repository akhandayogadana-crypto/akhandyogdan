export default {
  asvnc fetch(request, env){
    const url = new URL(request.url);

    if(url.pathname==="/"){
      url.ppathname = "/index.html";
    }
    return env.ASSESTS.fetch(
      new Request(url, request)
      };
    };
  };
  
