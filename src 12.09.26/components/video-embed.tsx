



export function VideoEmbed({ id }: { id: string }) {
    return (
        <div>
            <iframe 
                className="mx-auto"
                width="560" 
                height="315" 
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title="YouTube video player" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
            ></iframe>
        </div>
    )
}