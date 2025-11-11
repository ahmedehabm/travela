import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  createBooking as createBookingApi,
  getUserBookings,
  deleteUserBooking as deleteUserBookingApi,
} from "../../services/apitBookings";
import { useNavigate } from "react-router-dom";

export function useCreateBooking() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: createBooking, isPending: isCreating } = useMutation({
    mutationFn: (booking) => createBookingApi(booking),
    onSuccess: () => {
      toast.success("Booking successfully");
      queryClient.invalidateQueries(["user-bookings"]);
      queryClient.invalidateQueries(["home-tours"]);
      queryClient.invalidateQueries(["tour"]);
      navigate("/user/bookings", { replace: true });
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { createBooking, isCreating };
}

export function useGetUserBookings(userId) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["user-bookings", userId],
    queryFn: () => getUserBookings(userId),
    enabled: Boolean(userId),
  });

  return { bookings: data, isLoading, isError };
}

export function useDeleteUserBooking() {
  const queryClient = useQueryClient();
  const { mutate: deleteUserBooking, isPending: isDeleting } = useMutation({
    mutationFn: (bookingId) => deleteUserBookingApi(bookingId),
    onSuccess: () => {
      toast.success("Deleted successfully");

      queryClient.invalidateQueries(["user-bookings"]);
      queryClient.invalidateQueries(["home-tours"]);
      queryClient.invalidateQueries(["tour"]);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { deleteUserBooking, isDeleting };
}
