import '@/index.css'

interface GridsProps {
  className?: string | null;
}

export const Grids = (className?:GridsProps) => {
    return(
        <>
            <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.75 2.5H7.08333C7.77369 2.5 8.33333 3.05964 8.33333 3.75V7.08333C8.33333 7.77369 7.77369 8.33333 7.08333 8.33333H3.75C3.05964 8.33333 2.5 7.77369 2.5 7.08333V3.75C2.5 3.05964 3.05964 2.5 3.75 2.5Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
            <path d="M12.9167 2.5H16.25C16.9404 2.5 17.5 3.05964 17.5 3.75V7.08333C17.5 7.77369 16.9404 8.33333 16.25 8.33333H12.9167C12.2263 8.33333 11.6667 7.77369 11.6667 7.08333V3.75C11.6667 3.05964 12.2263 2.5 12.9167 2.5Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
            <path d="M3.75 11.6667H7.08333C7.77369 11.6667 8.33333 12.2263 8.33333 12.9167V16.25C8.33333 16.9404 7.77369 17.5 7.08333 17.5H3.75C3.05964 17.5 2.5 16.9404 2.5 16.25V12.9167C2.5 12.2263 3.05964 11.6667 3.75 11.6667Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
            <path d="M12.9167 11.6667H16.25C16.9404 11.6667 17.5 12.2263 17.5 12.9167V16.25C17.5 16.9404 16.9404 17.5 16.25 17.5H12.9167C12.2263 17.5 11.6667 16.9404 11.6667 16.25V12.9167C11.6667 12.2263 12.2263 11.6667 12.9167 11.6667Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
            </svg>
        </>
    )
}

export const Cup = (className?:GridsProps) => {
    return(
        <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.3333 7.5V6.66667H3.33333V12.5C3.33333 13.6051 3.77232 14.6649 4.55372 15.4463C5.33512 16.2277 6.39493 16.6667 7.5 16.6667H9.16667C10.2717 16.6667 11.3315 16.2277 12.1129 15.4463C12.8943 14.6649 13.3333 13.6051 13.3333 12.5M13.3333 7.5V12.5M13.3333 7.5H15C15.663 7.5 16.2989 7.76339 16.7678 8.23223C17.2366 8.70107 17.5 9.33696 17.5 10C17.5 10.663 17.2366 11.2989 16.7678 11.7678C16.2989 12.2366 15.663 12.5 15 12.5H13.3333M6.66667 2.5V4.16667M10 2.5V4.16667" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        </svg>

    )
}

export const Orders = (className?:GridsProps) => {
    return(
        <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.83333 2.5H14.1667C15.0871 2.5 15.8333 3.24619 15.8333 4.16667V15.8333C15.8333 16.7538 15.0871 17.5 14.1667 17.5H5.83333C4.91286 17.5 4.16667 16.7538 4.16667 15.8333V4.16667C4.16667 3.24619 4.91286 2.5 5.83333 2.5Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        <path d="M7.5 6.66666H12.5M7.5 9.99999H12.5M7.5 13.3333H10.8333" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        </svg>
    )
}

export const Users = (className?:GridsProps) => {
    return(
        <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5.83333 2.5H14.1667C15.0871 2.5 15.8333 3.24619 15.8333 4.16667V15.8333C15.8333 16.7538 15.0871 17.5 14.1667 17.5H5.83333C4.91286 17.5 4.16667 16.7538 4.16667 15.8333V4.16667C4.16667 3.24619 4.91286 2.5 5.83333 2.5Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        <path d="M7.5 6.66666H12.5M7.5 9.99999H12.5M7.5 13.3333H10.8333" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        </svg>
    )
}

export const Settings = (className?:GridsProps) => {
    return(
        <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3.33333 5.83334H16.6667M3.33333 14.1667H16.6667" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        <path d="M7.5 8.33334C8.88071 8.33334 10 7.21406 10 5.83334C10 4.45263 8.88071 3.33334 7.5 3.33334C6.11929 3.33334 5 4.45263 5 5.83334C5 7.21406 6.11929 8.33334 7.5 8.33334Z" fill="#30251F" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        <path d="M13.3333 16.6667C14.714 16.6667 15.8333 15.5474 15.8333 14.1667C15.8333 12.7859 14.714 11.6667 13.3333 11.6667C11.9526 11.6667 10.8333 12.7859 10.8333 14.1667C10.8333 15.5474 11.9526 16.6667 13.3333 16.6667Z" fill="#30251F" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#C8B9AD"/>
        </svg>
    )
}

export const Bell = (className?:GridsProps) => {
    return(
        <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.33333 17.5H11.6667M15 6.66667C15 5.34059 14.4732 4.06882 13.5355 3.13113C12.5979 2.19345 11.3261 1.66667 10 1.66667C8.67392 1.66667 7.40215 2.19345 6.46447 3.13113C5.52678 4.06882 5 5.34059 5 6.66667C5 12.5 2.5 12.5 2.5 14.1667H17.5C17.5 12.5 15 12.5 15 6.66667Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#6E5E51"/>
        </svg>
    )
}

export const Pin = (className?:GridsProps) => {
    return(
        <svg className={className?.className||undefined} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.8333 8.33333C15.8333 12.5 9.99999 17.5 9.99999 17.5C9.99999 17.5 4.16666 12.5 4.16666 8.33333C4.16666 7.56729 4.31754 6.80875 4.61069 6.10101C4.90384 5.39328 5.33353 4.75022 5.8752 4.20854C6.41688 3.66687 7.05994 3.23719 7.76767 2.94404C8.4754 2.65088 9.23395 2.5 9.99999 2.5C10.766 2.5 11.5246 2.65088 12.2323 2.94404C12.94 3.23719 13.5831 3.66687 14.1248 4.20854C14.6665 4.75022 15.0961 5.39328 15.3893 6.10101C15.6824 6.80875 15.8333 7.56729 15.8333 8.33333Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#72503C"/>
        <path d="M11.6667 8.33333C11.6667 9.25381 10.9205 10 10 10C9.07954 10 8.33334 9.25381 8.33334 8.33333C8.33334 7.41286 9.07954 6.66667 10 6.66667C10.9205 6.66667 11.6667 7.41286 11.6667 8.33333Z" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" stroke="#72503C"/>
        </svg>
    )
}