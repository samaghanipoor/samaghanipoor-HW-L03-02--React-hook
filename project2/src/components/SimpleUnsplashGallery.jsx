import React, { useEffect, useState, useMemo, useCallback } from "react";

export function SimpleUnsplashGallery() {
  const [key, setKey] = useState("");
  const [search, setSearch] = useState("nature");
  const [page, setPage] = useState(1);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const perPage = 12;
  const canLoad = useMemo(() => key.trim().length > 5, [key]);

  // ✅ wrap getImages in useCallback to avoid missing dependency warning
  const getImages = useCallback(
    async (reset = false) => {
      if (!canLoad) return;
      try {
        setLoading(true);
        setError("");

        const nextPage = reset ? 1 : page;
        const url = new URL("https://api.unsplash.com/search/photos");
        url.searchParams.set("query", search);
        url.searchParams.set("page", nextPage);
        url.searchParams.set("per_page", perPage);

        const res = await fetch(url, {
          headers: { Authorization: `Client-ID ${key.trim()}` },
        });

        if (!res.ok) throw new Error("Failed to fetch images.");

        const data = await res.json();
        const newImages = (data.results || []).map((p) => ({
          id: p.id,
          alt: p.alt_description || "",
          src: p.urls?.small,
          full: p.links?.html,
          author: p.user?.name,
        }));

        setImages((prev) => (reset ? newImages : [...prev, ...newImages]));
        setPage(reset ? 2 : page + 1);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [canLoad, page, search, key] // dependencies
  );

  useEffect(() => {
    if (canLoad) getImages(true);
  }, [canLoad, getImages]);

  const handleSearch = (e) => {
    e.preventDefault();
    getImages(true);
  };

  return (
    <div className="bg-red-100 max-w-5xl mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold">Unsplash Gallery</h2>
      <p className="text-sm text-black-500">Enter your Access Key and a search term to see images.</p>

      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Unsplash Access Key"
          className="border rounded-lg px-3 py-2"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search term (e.g., cats)"
          className="border rounded-lg px-3 py-2"
        />
        <button type="submit" className="bg-black text-white rounded-lg px-4 py-2">
          Search
        </button>
        <button
          type="button"
          onClick={() => getImages(true)}
          className="border rounded-lg px-4 py-2"
        >
          Refresh
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {images.map((img) => (
          <a
            key={img.id}
            href={img.full}
            target="_blank"
            rel="noreferrer"
            className="group block overflow-hidden rounded-xl border"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-40 object-cover group-hover:scale-105 transition-transform"
            />
            <div className="p-2 text-xs text-black-600">{img.author}</div>
          </a>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => getImages(false)}
          disabled={!canLoad || loading}
          className="border rounded-lg px-4 py-2 disabled:opacity-50"
        >
          {loading ? "Loading…" : "Load More"}
        </button>
      </div>

      {!canLoad && (
        <p className="text-xs text-black-500">
          To use this, get a free Access Key from Unsplash Developers and enter it above.
        </p>
      )}
    </div>
  );
}
