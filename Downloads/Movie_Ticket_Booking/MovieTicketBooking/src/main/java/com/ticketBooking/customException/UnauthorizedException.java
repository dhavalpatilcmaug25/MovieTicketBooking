package com.ticketBooking.customException;

public class UnauthorizedException extends RuntimeException {
	
	private static final long serialVersionUID = 1L;

	public UnauthorizedException(String mesg) {
		super(mesg);
	}
}