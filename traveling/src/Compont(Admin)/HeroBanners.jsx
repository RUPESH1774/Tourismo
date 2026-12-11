import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { ChevronDown, ChevronUp, ImagePlus, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import Loading from "../Common/Loading";

const bannersUrl = `${import.meta.env.VITE_API_URL}/api/admin/hero-banners`;

const HeroBanners = () => {
  const [banners, setBanners] = useState([]);
  const [image, setImage] = useState(null);
  const [altText, setAltText] = useState("");
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const imageInput = useRef(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const objectUrl = image ? URL.createObjectURL(image) : "";
    setPreview(objectUrl);
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [image]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBanners = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(bannersUrl, {
          signal: controller.signal,
        });

        if (!Array.isArray(data?.banners)) {
          throw new Error("The banners response did not contain a valid list.");
        }

        setBanners(data.banners);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          console.error("Unable to load home banners:", requestError);
          setError(
            requestError?.response?.data?.message ||
              requestError.message ||
              "Unable to load home banners.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBanners();
    return () => controller.abort();
  }, []);

  const handleUpload = async (event) => {
    event.preventDefault();

    if (!image) {
      toast.error("Choose an image to upload.");
      return;
    }

    const payload = new FormData();
    payload.append("image", image);
    payload.append("altText", altText);
    setUploading(true);

    try {
      const { data } = await axios.post(bannersUrl, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!Array.isArray(data?.banners)) {
        throw new Error("The upload response did not contain the updated banner list.");
      }

      setBanners(data.banners);
      setImage(null);
      setAltText("");
      if (imageInput.current) {
        imageInput.current.value = "";
      }
      toast.success(data.message || "Homepage banner added.");
    } catch (requestError) {
      console.error("Unable to upload homepage banner:", requestError);
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to upload homepage banner.",
      );
    } finally {
      setUploading(false);
    }
  };

  const moveBanner = async (index, direction) => {
    const nextBanners = [...banners];
    const targetIndex = index + direction;
    [nextBanners[index], nextBanners[targetIndex]] = [
      nextBanners[targetIndex],
      nextBanners[index],
    ];
    setUpdating(true);

    try {
      const { data } = await axios.put(
        `${bannersUrl}/order`,
        { bannerIds: nextBanners.map((banner) => banner._id) },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (!Array.isArray(data?.banners)) {
        throw new Error("The reorder response did not contain the updated banner list.");
      }

      setBanners(data.banners);
    } catch (requestError) {
      console.error("Unable to reorder homepage banners:", requestError);
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to reorder homepage banners.",
      );
    } finally {
      setUpdating(false);
    }
  };

  const deleteBanner = async (banner) => {
    if (!window.confirm("Remove this image from the Home page carousel?")) {
      return;
    }

    setUpdating(true);

    try {
      const { data } = await axios.delete(`${bannersUrl}/${banner._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!Array.isArray(data?.banners)) {
        throw new Error("The delete response did not contain the updated banner list.");
      }

      setBanners(data.banners);
      toast.success(data.message || "Homepage banner removed.");
    } catch (requestError) {
      console.error("Unable to delete homepage banner:", requestError);
      toast.error(
        requestError?.response?.data?.message ||
          requestError.message ||
          "Unable to delete homepage banner.",
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <main className="mx-auto max-w-6xl space-y-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Home page content
        </p>
        <h1 className="mt-2 text-3xl font-bold text-secondary">
          Hero Carousel Images
        </h1>
        <p className="mt-2 max-w-2xl text-gray-600">
          Upload and arrange the images shown behind the Home page welcome
          message. The heading and buttons stay the same for every slide.
        </p>
      </header>

      <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
        <h2 className="mb-5 text-xl font-semibold text-secondary">
          Add a slide
        </h2>
        <form
          onSubmit={handleUpload}
          className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(220px,320px)]"
        >
          <div className="space-y-4">
            <label
              htmlFor="hero-banner-image"
              className="block text-sm font-medium text-gray-700"
            >
              Image (JPG, PNG, or WebP; maximum 8 MB)
            </label>
            <input
              ref={imageInput}
              id="hero-banner-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              required
              onChange={(event) => setImage(event.target.files?.[0] || null)}
              className="block w-full rounded-lg border border-gray-300 p-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-primary/10 file:px-4 file:py-2 file:font-semibold file:text-primary"
            />
            <label
              htmlFor="hero-banner-alt"
              className="block text-sm font-medium text-gray-700"
            >
              Image description for accessibility
            </label>
            <input
              id="hero-banner-alt"
              type="text"
              maxLength={140}
              value={altText}
              onChange={(event) => setAltText(event.target.value)}
              placeholder="For example: Mountain lake at sunrise"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="submit"
              disabled={uploading}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-white transition hover:bg-primary/85 disabled:cursor-wait disabled:opacity-60"
            >
              <ImagePlus size={18} aria-hidden="true" />
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>

          <div className="flex min-h-44 items-center justify-center overflow-hidden rounded-xl border border-dashed border-gray-300 bg-slate-50">
            {preview ? (
              <img
                src={preview}
                alt="Preview of the selected banner"
                className="h-full max-h-64 w-full object-cover"
              />
            ) : (
              <p className="px-5 text-center text-sm text-gray-500">
                Selected image preview
              </p>
            )}
          </div>
        </form>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-secondary">
              Current slides
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              The carousel follows this order and advances automatically.
            </p>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {banners.length} {banners.length === 1 ? "image" : "images"}
          </span>
        </div>

        {loading ? (
          <div className="flex justify-center py-10">
            <Loading />
          </div>
        ) : error ? (
          <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">
            {error}
          </p>
        ) : banners.length === 0 ? (
          <p className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-500">
            No hero images uploaded yet. Add the first slide above.
          </p>
        ) : (
          <ol className="space-y-3">
            {banners.map((banner, index) => (
              <li
                key={banner._id}
                className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-3 shadow-sm sm:flex-nowrap"
              >
                <span className="w-8 shrink-0 text-center font-semibold text-primary">
                  {index + 1}
                </span>
                <img
                  src={banner.image}
                  alt={banner.altText}
                  className="h-20 w-32 shrink-0 rounded-lg object-cover sm:h-24 sm:w-40"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-gray-800">
                    {banner.altText}
                  </p>
                  <p className="text-sm text-gray-500">Carousel slide {index + 1}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Move slide ${index + 1} up`}
                    disabled={updating || index === 0}
                    onClick={() => moveBanner(index, -1)}
                    className="rounded-lg border border-gray-200 p-2 text-gray-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronUp size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move slide ${index + 1} down`}
                    disabled={updating || index === banners.length - 1}
                    onClick={() => moveBanner(index, 1)}
                    className="rounded-lg border border-gray-200 p-2 text-gray-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronDown size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete slide ${index + 1}`}
                    disabled={updating}
                    onClick={() => deleteBanner(banner)}
                    className="rounded-lg border border-red-100 p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-50"
                  >
                    <Trash2 size={19} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </main>
  );
};

export default HeroBanners;
