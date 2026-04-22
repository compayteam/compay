package com.b.compay.global.exception;

public class FdsBlockedException extends CustomException {
    public FdsBlockedException() {
        super(ErrorCode.FDS_BLOCKED);
    }
}
