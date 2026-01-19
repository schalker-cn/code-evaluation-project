<script lang="tsx">
export default defineComponent({
  setup(props) {
    return () => {
      return (
        <div
          ref={imageRef} class={'group relative  h-full ' + props.className}
          {...getClickPreviewMethod()}
          style={{
            height: props.loadingHeight,
            zIndex: isLoading.value
              ? 10
              : error.value
                ? 999
                : 0
          }}>
          <img
            {...imageProps}
            class={imageClasses}
            onload={handleLoad}
            src={props.src}
            onerror={handleError}
            preview-disabled={myPreviewDisabled.value}
            style={{
              borderRadius: props.borderRadius,
              opacity: isLoading.value
                ? 0
                : 1,
            }} />
          <div
            v-show={isLoading.value}
            class='flex absolute top-0 left-0 justify-center items-center w-full h-full'
          >
            <n-skeleton class={props.className} loadingWidth={props.loadingWidth} height={props.loadingHeight} />
          </div>
        </div>
      );
    };
  }
});
</script>
