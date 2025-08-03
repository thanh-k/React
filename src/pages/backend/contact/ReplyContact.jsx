import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ContactService from "../../../services/contactService";

function ReplyContact() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const adminEmail = user.email || "";

  const [contact, setContact] = useState(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setLoading(true);
    ContactService.getById(id)
      .then(res => {
        setContact(res.contact || null);
        setReply((res.contact && res.contact.reply) || "");
        setLoading(false);
      })
      .catch(() => {
        setContact(null);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!reply.trim()) {
      alert("Vui lòng nhập nội dung trả lời!");
      return;
    }
    setSending(true);
    try {
      const res = await ContactService.reply(id, { reply, adminEmail });
      if (res.data && res.data.success) {
        setContact({ ...contact, status: 1, reply });
      } else {
        alert("Gửi thất bại: " + ((res.data && res.data.message) || "Không rõ lỗi!"));
      }
    } catch (err) {
      alert("Gửi thất bại: " + err.message);
    }
    setSending(false);
  };

  if (loading) return <div>Đang tải dữ liệu...</div>;
  if (!contact) return <div>Không tìm thấy liên hệ!</div>;

  // ** THÊM DÒNG NÀY **
  const isReplied = contact && String(contact.status) === "1";

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">
        {isReplied ? "Liên hệ đã được trả lời" : "Trả lời liên hệ"}
      </h2>
      <div>
        <label className="block font-semibold">Họ và tên người gửi:</label>
        <input
          type="text"
          className="border p-2 rounded w-full"
          value={contact.name}
          readOnly
        />
      </div>
      <div>
        <label className="block font-semibold">Email người liên hệ:</label>
        <input
          type="text"
          className="border p-2 rounded w-full"
          value={contact.email}
          readOnly
        />
      </div>
      <div>
        <label className="block font-semibold">Email người quản lý:</label>
        <input
          type="text"
          className="border p-2 rounded w-full"
          value={adminEmail}
          readOnly
        />
      </div>
      <div>
        <label className="block font-semibold">Nội dung trả lời:</label>
        {isReplied ? (
          <div
            className="border p-2 rounded bg-gray-100 min-h-[48px]"
            style={{ color: "green", fontWeight: 600 }}
          >
            Đã trả lời
          </div>
        ) : (
          <>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              className="border rounded w-full p-2 min-h-[100px]"
              required
            />
            <div className="flex gap-2 mt-2">
              <button
                type="button"
                onClick={handleSubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
              >
                Gửi trả lời
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="bg-blue-600 text-white px-4 py-2 rounded font-semibold"
              >
                Quay lại
              </button>
            </div>
          </>
        )}
      </div>
      {isReplied && (
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 rounded bg-blue-600 text-white"
        >Quay lại</button>
      )}
    </div>
  );
}

export default ReplyContact;
