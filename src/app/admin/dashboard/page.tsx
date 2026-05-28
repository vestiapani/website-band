"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/clients";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Trash2,
  Edit,
  X,
  Image as ImageIcon,
  Mic2,
  LogOut,
  Menu,
  User,
  Save,
} from "lucide-react";

export default function Dashboard() {
  // Tambahan tab 'profile'
  const [activeTab, setActiveTab] = useState<
    "portfolio" | "gallery" | "profile"
  >("portfolio");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // State form input (Portfolio/Gallery)
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [editId, setEditId] = useState<number | null>(null);
  const [existingImage, setExistingImage] = useState("");

  // State form (Profile Admin)
  const [adminName, setAdminName] = useState("");
  const [adminAvatar, setAdminAvatar] = useState(
    "/assets/absurd-removebg-preview.png",
  );
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // State Data & UI
  const [loading, setLoading] = useState(false);
  const [portfolios, setPortfolios] = useState<any[]>([]);
  const [galleries, setGalleries] = useState<any[]>([]);

  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();
      if (error || !user) {
        router.push("/admin/login");
      } else {
        // Ambil nama dan foto profil dari metadata Supabase
        setAdminName(user.user_metadata?.full_name || "Admin Absurd");
        setAdminAvatar(
          user.user_metadata?.avatar_url ||
            "/assets/absurd-removebg-preview.png",
        );
        fetchData();
      }
    };
    checkAuth();
  }, [router, supabase.auth]);

  const fetchData = async () => {
    const { data: portData } = await supabase
      .from("portfolio")
      .select("*")
      .order("created_at", { ascending: false });
    if (portData) setPortfolios(portData);

    const { data: galData } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });
    if (galData) setGalleries(galData);
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setFile(null);
    setEditId(null);
    setExistingImage("");
    const fileInput = document.getElementById(
      "file-upload",
    ) as HTMLInputElement;
    if (fileInput) fileInput.value = "";
  };

  // Fungsi simpan Portfolio & Gallery
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "portfolio" && !title) return alert("Judul wajib diisi!");
    if (!editId && !file) return alert("Foto wajib diisi untuk data baru!");

    setLoading(true);
    try {
      let finalImageUrl = existingImage;

      if (file) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from("band_assets")
          .upload(fileName, file);
        if (uploadError) throw uploadError;
        const { data: urlData } = supabase.storage
          .from("band_assets")
          .getPublicUrl(fileName);
        finalImageUrl = urlData.publicUrl;
      }

      if (activeTab === "portfolio") {
        if (editId)
          await supabase
            .from("portfolio")
            .update({ title, description, image: finalImageUrl })
            .eq("id", editId);
        else
          await supabase
            .from("portfolio")
            .insert([{ title, description, image: finalImageUrl }]);
      } else {
        if (editId)
          await supabase
            .from("gallery")
            .update({ image: finalImageUrl })
            .eq("id", editId);
        else await supabase.from("gallery").insert([{ image: finalImageUrl }]);
      }

      alert("🔥 Data berhasil disimpan!");
      resetForm();
      fetchData();
    } catch (error: any) {
      alert("Gagal menyimpan: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (
    id: number,
    imageUrl: string,
    table: "portfolio" | "gallery",
  ) => {
    if (!window.confirm("Yakin mau menghapus data ini?")) return;
    try {
      await supabase.from(table).delete().eq("id", id);
      const fileName = imageUrl.split("/").pop();
      if (fileName)
        await supabase.storage.from("band_assets").remove([fileName]);
      alert("Data berhasil dihapus!");
      fetchData();
      if (editId === id) resetForm();
    } catch (error: any) {
      alert("Gagal menghapus: " + error.message);
    }
  };

  // Fungsi Update Profil Akun Admin
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let finalAvatarUrl = adminAvatar;

      if (avatarFile) {
        const fileExt = avatarFile.name.split(".").pop();
        const fileName = `avatar-${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from("band_assets")
          .upload(fileName, avatarFile);
        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("band_assets")
          .getPublicUrl(fileName);
        finalAvatarUrl = urlData.publicUrl;
      }

      // Update data di tabel sistem Auth Supabase
      const { error } = await supabase.auth.updateUser({
        data: { full_name: adminName, avatar_url: finalAvatarUrl },
      });

      if (error) throw error;

      setAdminAvatar(finalAvatarUrl);
      alert("😎 Profil Admin berhasil diperbarui!");
      setAvatarFile(null);
    } catch (error: any) {
      alert("Gagal mengupdate profil: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  return (
    <div className="fixed inset-0 z-[100] flex h-screen bg-[#050505] text-white overflow-hidden">
      {/* TOMBOL MENU MOBILE */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="md:hidden absolute top-4 left-4 z-[110] p-2 bg-[#0a0a0a] rounded-lg border border-white/10"
      >
        <Menu size={24} />
      </button>

      {/* SIDEBAR */}
      <aside
        className={`
        fixed md:static inset-y-0 left-0 z-[120] w-64 bg-[#0a0a0a] border-r border-white/5 flex flex-col transition-transform duration-300
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        <div className="p-6 border-b border-white/5 flex flex-col items-center">
          <div className="w-20 h-20 relative rounded-full overflow-hidden border-2 border-[#ff2b2b] mb-3 bg-black">
            <img
              src={adminAvatar || "/assets/absurd-removebg-preview.png"}
              alt="Admin"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-bebas text-2xl tracking-widest text-white">
            {adminName}
          </h1>
          <p className="text-xs text-[#ff2b2b] uppercase tracking-widest font-bold mt-1">
            Super Admin
          </p>

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden absolute top-4 right-4 text-gray-400"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => {
              setActiveTab("portfolio");
              resetForm();
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bebas tracking-wider text-xl transition-all ${
              activeTab === "portfolio"
                ? "bg-[#ff2b2b] text-white shadow-[0_0_15px_rgba(255,43,43,0.3)]"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Mic2 size={20} /> PANGGUNG
          </button>
          <button
            onClick={() => {
              setActiveTab("gallery");
              resetForm();
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bebas tracking-wider text-xl transition-all ${
              activeTab === "gallery"
                ? "bg-[#ff2b2b] text-white shadow-[0_0_15px_rgba(255,43,43,0.3)]"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <ImageIcon size={20} /> GALERI
          </button>
          <div className="my-4 border-t border-white/5"></div>
          <button
            onClick={() => {
              setActiveTab("profile");
              setIsMobileMenuOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bebas tracking-wider text-xl transition-all ${
              activeTab === "profile"
                ? "bg-white/10 text-white"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <User size={20} /> KELOLA PROFIL
          </button>
        </nav>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-red-900/50 text-gray-400 hover:text-white rounded-lg transition-colors font-bebas tracking-wider text-xl"
          >
            <LogOut size={20} /> KELUAR
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-[#050505]">
        <header className="hidden md:flex items-center px-10 py-6 border-b border-white/5 bg-[#0a0a0a]/50">
          <h2 className="font-bebas text-3xl tracking-wider text-white">
            {activeTab === "portfolio" && "DATABASE PANGGUNG"}
            {activeTab === "gallery" && "DATABASE GALERI VISUAL"}
            {activeTab === "profile" && "PENGATURAN PROFIL ADMIN"}
          </h2>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar pt-20 md:pt-10">
          {/* TAMPILAN TAB PORTFOLIO & GALLERY */}
          {activeTab !== "profile" && (
            <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8">
              {/* PANEL KIRI: FORM */}
              <div className="bg-[#0a0a0a] p-6 rounded-2xl border border-white/5 h-fit shadow-xl">
                <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                  <h3 className="font-bebas text-2xl tracking-wider text-[#ff2b2b]">
                    {editId ? `UBAH DATA` : `TAMBAH BARU`}
                  </h3>
                  {editId && (
                    <button
                      onClick={resetForm}
                      className="text-gray-400 hover:text-white flex items-center gap-1 text-sm bg-white/5 px-2 py-1 rounded"
                    >
                      <X size={14} /> Batal
                    </button>
                  )}
                </div>

                <form onSubmit={handleSave} className="space-y-5">
                  {activeTab === "portfolio" && (
                    <>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          Nama Acara
                        </label>
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="w-full bg-black border border-white/10 p-3 rounded-lg focus:border-[#ff2b2b] outline-none transition-colors"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          Deskripsi
                        </label>
                        <textarea
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className="w-full bg-black border border-white/10 p-3 rounded-lg h-24 focus:border-[#ff2b2b] outline-none resize-none transition-colors"
                        />
                      </div>
                    </>
                  )}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      {editId ? "Ganti Foto" : "Unggah Foto (JPG/PNG)"}
                    </label>
                    {editId && existingImage && !file && (
                      <div className="mb-3 relative w-full h-32 rounded-lg overflow-hidden border border-white/10">
                        <Image
                          src={existingImage}
                          alt="Preview"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <input
                      id="file-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-white/5 file:text-white hover:file:bg-[#ff2b2b] cursor-pointer"
                      required={!editId}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#ff2b2b] text-white font-bebas text-xl tracking-widest py-4 rounded-lg mt-2 hover:bg-white hover:text-black transition-colors disabled:opacity-50"
                  >
                    {loading
                      ? "MEMPROSES..."
                      : editId
                        ? "SIMPAN PERUBAHAN"
                        : "PUBLISH KE DATABASE"}
                  </button>
                </form>
              </div>

              {/* PANEL KANAN: LIST DATA */}
              <div className="bg-[#0a0a0a] p-6 rounded-2xl border border-white/5 shadow-xl">
                <h3 className="font-bebas text-xl tracking-wider text-gray-400 mb-6 border-b border-white/5 pb-4">
                  DATA TERDAFTAR (
                  {(activeTab === "portfolio" ? portfolios : galleries).length})
                </h3>
                <div className="space-y-3">
                  {(activeTab === "portfolio" ? portfolios : galleries)
                    .length === 0 ? (
                    <div className="py-10 text-center border border-dashed border-white/10 rounded-xl">
                      <p className="text-gray-500 italic">
                        Belum ada data. Silakan tambah baru.
                      </p>
                    </div>
                  ) : (
                    (activeTab === "portfolio" ? portfolios : galleries).map(
                      (item) => (
                        <div
                          key={item.id}
                          className="bg-black p-3 rounded-xl border border-white/5 flex gap-4 items-center group hover:border-[#ff2b2b]/30 transition-colors"
                        >
                          <div className="w-20 h-20 relative rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                            <Image
                              src={item.image}
                              alt="Data"
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-grow min-w-0">
                            {activeTab === "portfolio" ? (
                              <>
                                <h4 className="font-bold text-white truncate">
                                  {item.title}
                                </h4>
                                <p className="text-xs text-gray-500 line-clamp-1 mt-1">
                                  {item.description}
                                </p>
                              </>
                            ) : (
                              <h4 className="font-bold text-gray-400 text-sm">
                                Visual Galeri ID: {item.id}
                              </h4>
                            )}
                          </div>
                          <div className="flex gap-2 flex-shrink-0">
                            <button
                              onClick={() => {
                                setEditId(item.id);
                                setExistingImage(item.image);
                                setTitle(item.title || "");
                                setDescription(item.description || "");
                                setFile(null);
                              }}
                              className="p-2 bg-white/5 hover:bg-blue-600/20 hover:text-blue-400 rounded-lg text-gray-400 transition-colors"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(item.id, item.image, activeTab)
                              }
                              className="p-2 bg-white/5 hover:bg-red-600/20 hover:text-red-400 rounded-lg text-gray-400 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ),
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAMPILAN TAB PROFIL */}
          {activeTab === "profile" && (
            <div className="max-w-2xl mx-auto">
              <div className="bg-[#0a0a0a] p-8 rounded-2xl border border-white/5 shadow-xl">
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                  <div className="p-3 bg-white/5 rounded-xl text-[#ff2b2b]">
                    <User size={32} />
                  </div>
                  <div>
                    <h3 className="font-bebas text-3xl tracking-wider text-white">
                      Identitas Admin
                    </h3>
                    <p className="text-gray-500 text-sm">
                      Ubah nama dan foto profil yang tampil di dashboard.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-6">
                  <div className="flex flex-col items-center mb-8">
                    <div className="w-32 h-32 relative rounded-full overflow-hidden border-4 border-white/10 mb-4 bg-black group">
                      <img
                        src={
                          avatarFile
                            ? URL.createObjectURL(avatarFile)
                            : adminAvatar ||
                              "/assets/absurd-removebg-preview.png"
                        }
                        alt="Preview Avatar"
                        className="w-full h-full object-cover group-hover:opacity-50 transition-opacity"
                      />
                      <label className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer bg-black/50 transition-opacity">
                        <Edit size={24} className="text-white" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            setAvatarFile(e.target.files?.[0] || null)
                          }
                        />
                      </label>
                    </div>
                    <p className="text-xs text-gray-500">
                      Klik foto untuk mengganti avatar
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Nama Tampilan
                    </label>
                    <input
                      type="text"
                      value={adminName}
                      onChange={(e) => setAdminName(e.target.value)}
                      className="w-full bg-black border border-white/10 p-4 rounded-xl focus:border-[#ff2b2b] outline-none transition-colors text-lg"
                      placeholder="Masukkan nama kamu..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#7b1113] to-[#ff2b2b] text-white font-bebas text-2xl tracking-widest py-4 rounded-xl mt-6 hover:scale-[1.02] transition-transform disabled:opacity-50 shadow-[0_0_20px_rgba(255,43,43,0.2)]"
                  >
                    <Save size={24} />{" "}
                    {loading ? "MENYIMPAN..." : "SIMPAN IDENTITAS"}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
