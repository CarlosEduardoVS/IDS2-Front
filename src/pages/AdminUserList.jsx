import { useEffect, useState } from "react";
import { api } from "../api/http";
import { useParams } from "react-router-dom";
import MediaCard from "../components/MediaCard";

export default function AdminUserList() {
  const { id } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/api/admin/users/${id}/list`);
      setItems(data || []);
    })();
  }, [id]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Lista do usuário #{id}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it) => (
          <MediaCard key={it.entryId} item={it} />
        ))}
      </div>
    </div>
  );
}
