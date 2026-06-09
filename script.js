/* =========================================================
   1. LẤY CÁC PHẦN TỬ HTML
   ========================================================= */

const btnThem = document.getElementById("btnThem");
const btnHuy = document.getElementById("btnHuy");
const formOverlay = document.getElementById("formOverlay");
const tieuDeForm = document.getElementById("tieuDeForm");

const danhSach = document.getElementById("danhSach");
const tongSo = document.getElementById("tongSo");
const diemTrungBinh = document.getElementById("diemTrungBinh");

const tuKhoaTimKiemInput = document.getElementById("tuKhoaTimKiem");
const locLopHocInput = document.getElementById("locLopHoc");
const sapXepInput = document.getElementById("sapXep");
const btnResetBoLoc = document.getElementById("btnResetBoLoc");

const formNhap = document.getElementById("formNhap");

const maSinhVienInput = document.getElementById("maSinhVien");
const hoTenInput = document.getElementById("hoTen");
const ngaySinhInput = document.getElementById("ngaySinh");
const lopHocInput = document.getElementById("lopHoc");
const diemTBInput = document.getElementById("diemTB");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("matKhau");
const xacNhanMatKhauInput = document.getElementById("xacNhanMatKhau");
const ghiChuInput = document.getElementById("ghiChu");
const dongYDieuKhoanInput = document.getElementById("dongYDieuKhoan");

/* =========================================================
   2. LẤY DỮ LIỆU TỪ LOCAL STORAGE HOẶC DATA.JS
   ========================================================= */

let data = localStorage.getItem("danhSachSinhVien");
let danhSachSinhVien;

if (data === null) {
  danhSachSinhVien = duLieuMau;
  localStorage.setItem("danhSachSinhVien", JSON.stringify(danhSachSinhVien));
} else {
  danhSachSinhVien = JSON.parse(data);
}

/*
  viTriSua = -1: đang thêm mới
  viTriSua >= 0: đang sửa sinh viên ở vị trí đó
*/
let viTriSua = -1;

/* =========================================================
   3. HÀM LƯU LOCAL STORAGE
   ========================================================= */

function luuLocalStorage() {
  localStorage.setItem("danhSachSinhVien", JSON.stringify(danhSachSinhVien));
}

/* =========================================================
   4. HÀM LẤY GIỚI TÍNH TỪ RADIO
   ========================================================= */

function layGioiTinh() {
  const radioDangChon = document.querySelector(
    'input[name="gioiTinh"]:checked',
  );

  if (radioDangChon === null) {
    return "";
  }

  return radioDangChon.value;
}

/* =========================================================
   5. HÀM CHỌN RADIO GIỚI TÍNH KHI SỬA
   ========================================================= */

function ganGioiTinh(gioiTinh) {
  const radio = document.querySelector(
    `input[name="gioiTinh"][value="${gioiTinh}"]`,
  );

  if (radio !== null) {
    radio.checked = true;
  }
}

/* =========================================================
   6. MỞ POPUP THÊM
   ========================================================= */

btnThem.addEventListener("click", function () {
  // viTriSua = -1;
  // formNhap.reset();
  // tieuDeForm.innerText = "Thêm sinh viên";
  formOverlay.style.display = "block";
});

/* =========================================================
   7. HỦY POPUP
   ========================================================= */

btnHuy.addEventListener("click", function () {
  viTriSua = -1;
  formNhap.reset();
  formOverlay.style.display = "none";
});

/* =========================================================
   8. RENDER DANH SÁCH
   Có tham số danhSachCanHienThi để phục vụ tìm kiếm/lọc.
   Nếu không truyền gì thì mặc định hiển thị toàn bộ danhSachSinhVien.
   ========================================================= */

function hienThiDanhSach(danhSachCanHienThi = danhSachSinhVien) {
  danhSach.innerHTML = "";

  danhSachCanHienThi.forEach(function (sinhVien, index) {
    /*
      Chú ý:
      - index ở đây là vị trí trong danhSachCanHienThi.
      - Để sửa/xóa đúng dữ liệu gốc khi đang tìm kiếm/lọc,
        ta tìm vị trí thật trong danhSachSinhVien bằng maSinhVien.
    */
    const viTriThuc = danhSachSinhVien.findIndex(function (sv) {
      return sv.maSinhVien === sinhVien.maSinhVien;
    });

    danhSach.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${sinhVien.maSinhVien}</td>
        <td>${sinhVien.hoTen}</td>
        <td>${sinhVien.ngaySinh}</td>
        <td>${sinhVien.lopHoc}</td>
        <td>${sinhVien.gioiTinh}</td>
        <td>${sinhVien.diemTB}</td>
        <td>${sinhVien.email}</td>
        <td>${sinhVien.trangThai}</td>
        <td>
          <button onclick="suaSinhVien(${viTriThuc})">Sửa</button>
          <button onclick="xoaSinhVien(${viTriThuc})">Xóa</button>
        </td>
      </tr>
    `;
  });

  tongSo.innerText = danhSachCanHienThi.length;

  let tongDiem = 0;

  danhSachCanHienThi.forEach(function (sinhVien) {
    tongDiem += Number(sinhVien.diemTB);
  });

  if (danhSachCanHienThi.length === 0) {
    diemTrungBinh.innerText = "0";
  } else {
    diemTrungBinh.innerText = (tongDiem / danhSachCanHienThi.length).toFixed(2);
  }
}

/* =========================================================
   9. MỞ POPUP SỬA
   ========================================================= */

function suaSinhVien(index) {
  viTriSua = index;

  const sinhVien = danhSachSinhVien[index];

  maSinhVienInput.value = sinhVien.maSinhVien;
  hoTenInput.value = sinhVien.hoTen;
  ngaySinhInput.value = sinhVien.ngaySinh;
  lopHocInput.value = sinhVien.lopHoc;
  ganGioiTinh(sinhVien.gioiTinh);
  diemTBInput.value = sinhVien.diemTB;
  emailInput.value = sinhVien.email;
  matKhauInput.value = sinhVien.matKhau;
  xacNhanMatKhauInput.value = sinhVien.matKhau;
  ghiChuInput.value = sinhVien.ghiChu;
  dongYDieuKhoanInput.checked = true;

  tieuDeForm.innerText = "Sửa sinh viên";
  formOverlay.style.display = "block";
}

/* =========================================================
   10. XÓA SINH VIÊN
   ========================================================= */

function xoaSinhVien(index) {
  const dongY = confirm("Bạn có chắc chắn muốn xóa sinh viên này không?");

  if (dongY === true) {
    danhSachSinhVien.splice(index, 1);
    luuLocalStorage();
    apDungTimKiemLocSapXep();
  }
}

/* =========================================================
   11. VALIDATE FORM
   Trả về true nếu hợp lệ, false nếu có lỗi.
   ========================================================= */

function kiemTraForm() {
  const maSinhVien = maSinhVienInput.value.trim();
  const hoTen = hoTenInput.value.trim();
  const ngaySinh = ngaySinhInput.value;
  const lopHoc = lopHocInput.value;
  const gioiTinh = layGioiTinh();
  const diemText = diemTBInput.value.trim();
  const email = emailInput.value.trim();
  const matKhau = matKhauInput.value;
  const xacNhanMatKhau = xacNhanMatKhauInput.value;
  const ghiChu = ghiChuInput.value.trim();

  /*
    1. Validate mã sinh viên:
    - Không rỗng
    - SV + 6 chữ số
  */
  const regexMaSV = /^SV\d{6}$/;

  if (maSinhVien === "") {
    alert("Mã sinh viên không được để trống");
    return false;
  }

  if (!regexMaSV.test(maSinhVien)) {
    alert('Mã sinh viên phải bắt đầu bằng "SV" và theo sau là 6 chữ số');
    return false;
  }

  /*
    Có thể dùng kiểm tra trùng mã.
    Khi thêm mới thì không cho trùng.
    Khi sửa thì bỏ qua chính sinh viên đang sửa.
  */
  const biTrungMa = danhSachSinhVien.some(function (sv, index) {
    return sv.maSinhVien === maSinhVien && index !== viTriSua;
  });

  if (biTrungMa) {
    alert("Mã sinh viên đã tồn tại");
    return false;
  }

  /*
    2. Validate họ tên:
    - Không rỗng
    - Chỉ chữ cái và khoảng trắng
  */
  const regexHoTen = /^[A-Za-zÀ-ỹ\s]+$/;

  if (hoTen === "") {
    alert("Họ và tên không được để trống");
    return false;
  }

  if (!regexHoTen.test(hoTen)) {
    alert("Họ và tên chỉ được chứa chữ cái và khoảng trắng");
    return false;
  }

  /*
    3. Validate ngày sinh:
    - Không rỗng
    - Từ 18 tuổi trở lên
  */
  if (ngaySinh === "") {
    alert("Ngày sinh không được để trống");
    return false;
  }

  const homNay = new Date();
  const ngaySinhDate = new Date(ngaySinh);

  let tuoi = homNay.getFullYear() - ngaySinhDate.getFullYear();
  const lechThang = homNay.getMonth() - ngaySinhDate.getMonth();
  const lechNgay = homNay.getDate() - ngaySinhDate.getDate();

  if (lechThang < 0 || (lechThang === 0 && lechNgay < 0)) {
    tuoi--;
  }

  if (tuoi < 18) {
    alert("Sinh viên phải từ 18 tuổi trở lên");
    return false;
  }

  /*
    4. Validate select lớp:
    - Phải chọn lớp
  */
  if (lopHoc === "") {
    alert("Vui lòng chọn lớp học");
    return false;
  }

  /*
    5. Validate radio giới tính:
    - Phải chọn Nam hoặc Nữ
  */
  if (gioiTinh === "") {
    alert("Vui lòng chọn giới tính");
    return false;
  }

  /*
    6. Validate điểm:
    - Từ 0 đến 10
    - Tối đa 2 chữ số thập phân
  */
  const regexDiem = /^(10|[0-9])(\.\d{1,2})?$/;

  if (diemText === "") {
    alert("Điểm trung bình không được để trống");
    return false;
  }

  if (!regexDiem.test(diemText)) {
    alert("Điểm phải từ 0 đến 10 và tối đa 2 chữ số thập phân");
    return false;
  }

  /*
    7. Validate email:
    - Không rỗng
    - Đúng định dạng
    - Kết thúc @student.edu.vn
  */
  const regexEmail = /^[A-Za-z0-9._%+-]+@student\.edu\.vn$/;

  if (email === "") {
    alert("Email không được để trống");
    return false;
  }

  if (!regexEmail.test(email)) {
    alert('Email phải đúng định dạng và kết thúc bằng "@student.edu.vn"');
    return false;
  }

  /*
    8. Validate mật khẩu:
    - Ít nhất 8 ký tự
    - Có chữ hoa, chữ thường, số, ký tự đặc biệt
  */
  const regexMatKhau =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  if (matKhau === "") {
    alert("Mật khẩu không được để trống");
    return false;
  }

  if (!regexMatKhau.test(matKhau)) {
    alert(
      "Mật khẩu phải có chữ hoa, chữ thường, số, ký tự đặc biệt và ít nhất 8 ký tự",
    );
    return false;
  }

  /*
    9. Validate xác nhận mật khẩu
  */
  if (xacNhanMatKhau === "") {
    alert("Xác nhận mật khẩu không được để trống");
    return false;
  }

  if (xacNhanMatKhau !== matKhau) {
    alert("Xác nhận mật khẩu không khớp");
    return false;
  }

  /*
    10. Validate textarea ghi chú:
    - Không bắt buộc
    - Nếu nhập thì tối đa 200 ký tự
  */
  if (ghiChu.length > 200) {
    alert("Ghi chú tối đa 200 ký tự");
    return false;
  }

  /*
    11. Validate checkbox:
    - Bắt buộc tick xác nhận
  */
  if (dongYDieuKhoanInput.checked === false) {
    alert("Bạn cần xác nhận thông tin trước khi lưu");
    return false;
  }

  return true;
}

/* =========================================================
   12. SUBMIT FORM: THÊM HOẶC SỬA
   ========================================================= */

formNhap.addEventListener("submit", function (event) {
  event.preventDefault();

  if (kiemTraForm() === false) {
    return;
  }

  const sinhVienMoi = {
    maSinhVien: maSinhVienInput.value.trim(),
    hoTen: hoTenInput.value.trim(),
    ngaySinh: ngaySinhInput.value,
    lopHoc: lopHocInput.value,
    gioiTinh: layGioiTinh(),
    diemTB: Number(diemTBInput.value.trim()),
    email: emailInput.value.trim(),
    matKhau: matKhauInput.value,
    ghiChu: ghiChuInput.value.trim(),
    trangThai: "Đang học",
  };

  if (viTriSua === -1) {
    danhSachSinhVien.push(sinhVienMoi);
  } else {
    danhSachSinhVien[viTriSua] = sinhVienMoi;
    viTriSua = -1;
  }

  luuLocalStorage();
  apDungTimKiemLocSapXep();

  formNhap.reset();
  formOverlay.style.display = "none";
});

/* =========================================================
   13. TÌM KIẾM + LỌC + SẮP XẾP
   ========================================================= */

function apDungTimKiemLocSapXep() {
  const tuKhoa = tuKhoaTimKiemInput.value.trim().toLowerCase();
  const lopCanLoc = locLopHocInput.value;
  const kieuSapXep = sapXepInput.value;

  /*
    Tạo bản sao của mảng gốc bằng spread [...]
    để sắp xếp không làm thay đổi trực tiếp mảng gốc.
  */
  let ketQua = [...danhSachSinhVien];

  /*
    Tìm kiếm theo:
    - Mã sinh viên
    - Họ tên
    - Email
  */
  if (tuKhoa !== "") {
    ketQua = ketQua.filter(function (sinhVien) {
      return (
        sinhVien.maSinhVien.toLowerCase().includes(tuKhoa) ||
        sinhVien.hoTen.toLowerCase().includes(tuKhoa) ||
        sinhVien.email.toLowerCase().includes(tuKhoa)
      );
    });
  }

  /*
    Lọc theo lớp học
  */
  if (lopCanLoc !== "") {
    ketQua = ketQua.filter(function (sinhVien) {
      return sinhVien.lopHoc === lopCanLoc;
    });
  }

  /*
    Sắp xếp
  */
  if (kieuSapXep === "tenAZ") {
    ketQua.sort(function (a, b) {
      return a.hoTen.localeCompare(b.hoTen);
    });
  }

  if (kieuSapXep === "diemTang") {
    ketQua.sort(function (a, b) {
      return Number(a.diemTB) - Number(b.diemTB);
    });
  }

  if (kieuSapXep === "diemGiam") {
    ketQua.sort(function (a, b) {
      return Number(b.diemTB) - Number(a.diemTB);
    });
  }

  hienThiDanhSach(ketQua);
}

/* Khi gõ vào ô tìm kiếm thì tự lọc */
tuKhoaTimKiemInput.addEventListener("input", function () {
  apDungTimKiemLocSapXep();
});

/* Khi đổi lớp cần lọc */
locLopHocInput.addEventListener("change", function () {
  apDungTimKiemLocSapXep();
});

/* Khi đổi kiểu sắp xếp */
sapXepInput.addEventListener("change", function () {
  apDungTimKiemLocSapXep();
});

/* Reset tìm kiếm/lọc/sắp xếp */
btnResetBoLoc.addEventListener("click", function () {
  tuKhoaTimKiemInput.value = "";
  locLopHocInput.value = "";
  sapXepInput.value = "";

  hienThiDanhSach();
});

/* =========================================================
   14. KHỞI CHẠY
   ========================================================= */

hienThiDanhSach();
