console.log("JS ĐÃ LOAD");

// ======================
// MODEL: NHÂN VIÊN
// ======================
class NhanVien {
  constructor(tk, ten, email, mk, ngay, luong, chucVu, gio) {
    this.taiKhoan = tk;
    this.hoTen = ten;
    this.email = email;
    this.matKhau = mk;
    this.ngayLam = ngay;
    this.luongCoBan = luong;
    this.chucVu = chucVu;
    this.gioLam = gio;

    this.tongLuong = this.tinhTongLuong();
    this.loaiNhanVien = this.xepLoai();
  }

  tinhTongLuong() {
    if (this.chucVu === "Giám đốc") return this.luongCoBan * 3;
    if (this.chucVu === "Trưởng Phòng") return this.luongCoBan * 2;
    return this.luongCoBan;
  }

  // ===== 6. XẾP LOẠI NHÂN VIÊN =====
  xepLoai() {
    if (this.gioLam >= 192) return "Xuất sắc";
    if (this.gioLam >= 176) return "Giỏi";
    if (this.gioLam >= 160) return "Khá";
    return "Trung bình";
  }
}

// ======================
// DATA
// ======================
let danhSachNhanVien = [];

// ======================
// EVENT
// ======================
btnThemNV.onclick = themNhanVien;
btnCapNhat.onclick = capNhatNhanVien;
btnTimNV.onclick = timNhanVien;

// ======================
// VALIDATION
// ======================
function validate(tk, ten, email, mk, ngay, luong, chucVu, gio) {
  if (!/^\d{4,6}$/.test(tk)) return alert("Tài khoản 4–6 ký số"), false;
  if (!/^[A-Za-zÀ-ỹ\s]+$/.test(ten)) return alert("Tên phải là chữ"), false;
  if (!/^\S+@\S+\.\S+$/.test(email)) return alert("Email sai"), false;
  if (!/^(?=.*\d)(?=.*[A-Z])(?=.*\W).{6,10}$/.test(mk))
    return alert("Mật khẩu 6–10 ký tự, có số, hoa, đặc biệt"), false;
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(ngay))
    return alert("Ngày làm mm/dd/yyyy"), false;
  if (luong < 1000000 || luong > 20000000)
    return alert("Lương 1–20 triệu"), false;
  if (!["Giám đốc", "Trưởng Phòng", "Nhân Viên"].includes(chucVu))
    return alert("Chọn chức vụ hợp lệ"), false;
  if (gio < 80 || gio > 200)
    return alert("Giờ làm 80–200"), false;

  return true;
}

// ======================
// FUNCTIONS
// ======================
function layDuLieuForm() {
  return {
    tk: tknv.value,
    ten: name.value,
    email: email.value,
    mk: password.value,
    ngay: datepicker.value,
    luong: Number(luongCB.value),
    chucVu: chucvu.value,
    gio: Number(gioLam.value),
  };
}

// ===== 2 + 3 + 4 + 5 =====
function themNhanVien() {
  const f = layDuLieuForm();
  if (!validate(f.tk, f.ten, f.email, f.mk, f.ngay, f.luong, f.chucVu, f.gio))
    return;

  const nv = new NhanVien(
    f.tk,
    f.ten,
    f.email,
    f.mk,
    f.ngay,
    f.luong,
    f.chucVu,
    f.gio
  );

  danhSachNhanVien.push(nv);
  renderTable(danhSachNhanVien);
  $("#myModal").modal("hide");
}

// ===== 7. XÓA NHÂN VIÊN =====
function xoaNhanVien(tk) {
  danhSachNhanVien = danhSachNhanVien.filter(
    (nv) => nv.taiKhoan !== tk
  );
  renderTable(danhSachNhanVien);
}

// ===== 8. CẬP NHẬT NHÂN VIÊN =====
function suaNhanVien(tk) {
  const nv = danhSachNhanVien.find((n) => n.taiKhoan === tk);
  tknv.value = nv.taiKhoan;
  tknv.disabled = true;
  name.value = nv.hoTen;
  email.value = nv.email;
  password.value = nv.matKhau;
  datepicker.value = nv.ngayLam;
  luongCB.value = nv.luongCoBan;
  chucvu.value = nv.chucVu;
  gioLam.value = nv.gioLam;
  $("#myModal").modal("show");
}

function capNhatNhanVien() {
  const f = layDuLieuForm();
  if (!validate(f.tk, f.ten, f.email, f.mk, f.ngay, f.luong, f.chucVu, f.gio))
    return;

  const index = danhSachNhanVien.findIndex(
    (nv) => nv.taiKhoan === f.tk
  );

  danhSachNhanVien[index] = new NhanVien(
    f.tk,
    f.ten,
    f.email,
    f.mk,
    f.ngay,
    f.luong,
    f.chucVu,
    f.gio
  );

  tknv.disabled = false;
  renderTable(danhSachNhanVien);
  $("#myModal").modal("hide");
}

// ===== 9. TÌM NHÂN VIÊN THEO LOẠI =====
function timNhanVien() {
  const keyword = searchName.value.toLowerCase();
  const result = danhSachNhanVien.filter((nv) =>
    nv.loaiNhanVien.toLowerCase().includes(keyword)
  );
  renderTable(result);
}

// ======================
// VIEW
// ======================
function renderTable(arr) {
  let html = "";
  arr.forEach((nv) => {
    html += `
      <tr>
        <td>${nv.taiKhoan}</td>
        <td>${nv.hoTen}</td>
        <td>${nv.email}</td>
        <td>${nv.ngayLam}</td>
        <td>${nv.chucVu}</td>
        <td>${nv.tongLuong.toLocaleString()}</td>
        <td>${nv.loaiNhanVien}</td>
        <td>
          <button class="btn btn-warning btn-sm"
            onclick="suaNhanVien('${nv.taiKhoan}')">Sửa</button>
          <button class="btn btn-danger btn-sm"
            onclick="xoaNhanVien('${nv.taiKhoan}')">Xóa</button>
        </td>
      </tr>
    `;
  });
  tableDanhSach.innerHTML = html;
}
