import React, { useEffect, useState, useCallback } from "react";

//  Image
import DefaultImage from "../../../assets/defaultImage.png";
import ApprovedAdmin from "../../../assets/ApprovedAdmin.png";
import ViewIcon from "../../../assets/viewIcon.png";
import SettingIcon from "../../../assets/settingIcon.png";
import AwardIcon from "../../../assets/awardIcon.png";
import EditIcon from "../../../assets/editIcon.png";

//  Material ui
import { Box, CircularProgress, Backdrop } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";

function MemberListing() {
  const [data, setData] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(0);
  const [loader, setLoader] = useState(false);

  const getDetail = useCallback(() => {
    (async () => {
      setLoader(true);
      // const lgAdmin = "?is_active=0";
      const lgAdmin = "";
      const paginate = "?page=" + currentPage + "&limit=" + pageSize;

      const response = await getAllCencomUser({ lgAdmin, paginate });
      if (response.status) {
        setTotalRecords(response.data.count);
        setData(response.data.data);
      }
      setLoader(false);
    })();
  }, [currentPage, pageSize]);

  const handlePageChange = (params) => {
    setCurrentPage(params + 1);
  };

  const handlePageSizeChange = (params) => {
    setPageSize(params);
  };

  useEffect(() => {
    const currentPageIndex = (currentPage - 1) * pageSize;
    setPageIndex(currentPageIndex);
  }, [currentPage, pageSize]);

  const columns = [
    {
      field: "",
      headerName: "",
      flex: 0.5,
      renderCell: (params) => {
        if (params.row.is_active === 0) {
          return (
            <input
              type="checkbox"
              className="custom-checkbox-styling"
              checked={selectedIds.includes(params.row.id)}
              onChange={() => handleSelectionChange(params.row.id)}
            />
          );
        }
      },
    },
    { field: "index", headerName: "#", flex: 0.5 },
    {
      field: "cover",
      headerName: "Image",
      flex: 1,
      valueGetter: ({ row }) => row.avatar || "",
      renderCell: (params) => (
        <div className="avatr">
          <img
            src={
              params.value !== ""
                ? process.env.REACT_APP_API_IMAGE_URL + params.value
                : DefaultImage
            }
            className="w-[50px] rounded-full h-[50px]"
            alt="Avatar"
          />
        </div>
      ),
    },
    {
      field: "name",
      headerName: "Name",
      flex: 1,
    },
    {
      field: "league?.name",
      headerName: "League",
      flex: 1,
      valueGetter: (params) => {
        return params.row?.league?.name ?? "";
      },
    },
    {
      headerName: "Action",
      field: "action",
      flex: 1,
      renderCell: ({ row }) => {
        return (
          <div className="flex flex-row items-center lg:gap-[6px]">
            <Tooltip anchorSelect=".ViewIconDetail" place="top">
              <span style={{ fontSize: "12px" }}>View Detail</span>
            </Tooltip>
            <Tooltip anchorSelect=".adminApprovedIcon" place="top">
              <span style={{ fontSize: "12px" }}>
                Make member as league admin
              </span>
            </Tooltip>
            <Tooltip anchorSelect=".approval" place="top">
              <span style={{ fontSize: "12px" }}>Approve</span>
            </Tooltip>
            <Tooltip anchorSelect=".AwardIcon" place="top">
              <span style={{ fontSize: "12px" }}>Award Points</span>
            </Tooltip>
            <Tooltip anchorSelect=".EditIcon" place="top">
              <span style={{ fontSize: "12px" }}>Edit Business Category</span>
            </Tooltip>
            <div
              className="flex flex-col items-center cursor-pointer"
              onClick={() => {
                setDetail(row);
                setModalOpen(true);
              }}
            >
              <img
                className="ViewIconDetail"
                src={ViewIcon}
                alt="viewIcon"
                style={{ width: "22px" }}
              />
            </div>
            {row.is_active === 0 && (
              <div
                className="flex flex-col items-center cursor-pointer"
                onClick={() => {
                  UserApproval([row.id]);
                }}
              >
                <img
                  className="approval"
                  src={SettingIcon}
                  alt="SettingIcon"
                  style={{ width: "22px" }}
                />
              </div>
            )}
            {row.is_lg_admin === 0 && row.is_active === 1 && (
              <div
                className="flex flex-col item-center cursor-pointer"
                onClick={() => {
                  leagueAdminFunc(row.id, row.is_active);
                }}
              >
                <img
                  className="adminApprovedIcon"
                  src={ApprovedAdmin}
                  alt="ApprovedAdmin"
                  style={{ width: "22px" }}
                />
              </div>
            )}
            <div
              className="flex flex-col item-center cursor-pointer"
              onClick={() => {
                setDetail(row);
                setAwardPointModal(true);
              }}
            >
              <img
                className="AwardIcon"
                src={AwardIcon}
                alt="AwardIcon"
                style={{ width: "22px" }}
              />
            </div>
            <div
              className="flex flex-col item-center cursor-pointer"
              onClick={() => {
                setDetail(row);
                setSelectedOptions(
                  row.company?.business_cat ? row.company?.business_cat : ""
                );
                setEditModalOpen(true);
              }}
            >
              <img
                className="EditIcon"
                src={EditIcon}
                alt="EditIcon"
                style={{ width: "22px" }}
              />
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <Backdrop
        sx={{ color: "#005125", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
      <div className="p-4-rounded-md">
        <div className="mx-auto">
          <div className="my-6">
            <Box height="90vh">
              <DataGrid
                rows={data.map((row, index) => ({
                  ...row,
                  index: pageIndex + index + 1,
                }))}
                columns={columns}
                pagination
                pageSize={pageSize}
                rowsPerPageOptions={[10, 25, 50]}
                rowCount={totalRecords}
                paginationMode="server"
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                getRowClassName={(params) => {
                  if (params.row.is_active === 0) {
                    return "bg-[#ACE1AF]";
                  }
                  return "";
                }}
              />
            </Box>
          </div>
        </div>
      </div>
    </>
  );
}

export default MemberListing;
