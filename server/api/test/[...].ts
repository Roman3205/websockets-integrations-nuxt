const router = createRouter()

router.get('/test', defineEventHandler(async (event) => {
    const eventStream = createEventStream(event);

  const interval = setInterval(async () => {
    await eventStream.push("Hello world");
  }, 1000);

  setTimeout(() => {
    eventStream.close()
  }, 6000)

  eventStream.onClosed(() => {
    console.log("Connection closed");
    clearInterval(interval);
  });

  return eventStream.send();
}))

router.get('/stream', defineEventHandler(async (event) => {
    setResponseHeader(event, "Content-Type", "text/html");
    setResponseHeader(event, "Cache-Control", "no-cache");
    setResponseHeader(event, "Transfer-Encoding", "chunked");

  let interval: NodeJS.Timeout;
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue("<ul>");

      interval = setInterval(() => {
        controller.enqueue("<li>" + Math.random() + "</li>");
      }, 100);

      setTimeout(() => {
        clearInterval(interval);
        controller.close();
      }, 1000);
    },
    cancel() {
      clearInterval(interval);
    },
  });

  return stream;
}))

export default useBase('/api/test', router.handler)